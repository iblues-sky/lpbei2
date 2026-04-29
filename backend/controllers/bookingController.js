import Booking from '../models/Booking.js';
import Event from '../models/Event.js';
import Service from '../models/Service.js';
import User from '../models/User.js';

export const createBooking = async (req, res) => {
  try {
    const { eventId, serviceId, totalPrice, bookingDate, notes } = req.body;

    const service = await Service.findById(serviceId);
    if (!service) {
      return res.status(404).json({ message: 'Service not found' });
    }

    const event = await Event.findById(eventId);
    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }

    const booking = new Booking({
      event: eventId,
      service: serviceId,
      creator: req.user.id,
      vendor: service.vendor,
      totalPrice,
      bookingDate,
      eventDate: event.date,
      notes
    });

    await booking.save();
    await booking.populate([
      { path: 'event', select: 'title date location' },
      { path: 'service', select: 'title category price' },
      { path: 'creator', select: 'firstName lastName profileImage' },
      { path: 'vendor', select: 'firstName lastName profileImage' }
    ]);

    res.status(201).json({
      message: 'Booking created successfully',
      booking
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id)
      .populate([
        { path: 'event' },
        { path: 'service' },
        { path: 'creator', select: 'firstName lastName email phone' },
        { path: 'vendor', select: 'firstName lastName email phone' }
      ]);

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    res.status(200).json({ booking });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getCreatorBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ creator: req.user.id })
      .populate([
        { path: 'event', select: 'title date location' },
        { path: 'service', select: 'title category price' },
        { path: 'vendor', select: 'firstName lastName profileImage rating' }
      ])
      .sort({ createdAt: -1 });

    res.status(200).json({ bookings });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getVendorBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ vendor: req.user.id })
      .populate([
        { path: 'event', select: 'title date location guestCount budget' },
        { path: 'service', select: 'title category' },
        { path: 'creator', select: 'firstName lastName email phone profileImage' }
      ])
      .sort({ createdAt: -1 });

    res.status(200).json({ bookings });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const acceptBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    if (booking.vendor.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    booking.status = 'accepted';
    await booking.save();

    // Add to event's vendorsBooked
    await Event.findByIdAndUpdate(
      booking.event,
      { $push: { vendorsBooked: booking._id } }
    );

    await booking.populate([
      { path: 'event' },
      { path: 'service' },
      { path: 'creator', select: 'firstName lastName' },
      { path: 'vendor', select: 'firstName lastName' }
    ]);

    res.status(200).json({
      message: 'Booking accepted',
      booking
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const rejectBooking = async (req, res) => {
  try {
    const { rejectionReason } = req.body;
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    if (booking.vendor.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    booking.status = 'rejected';
    booking.rejectionReason = rejectionReason;
    await booking.save();

    await booking.populate([
      { path: 'event' },
      { path: 'service' },
      { path: 'creator', select: 'firstName lastName' },
      { path: 'vendor', select: 'firstName lastName' }
    ]);

    res.status(200).json({
      message: 'Booking rejected',
      booking
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const completeBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    if (booking.vendor.toString() !== req.user.id && booking.creator.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    booking.status = 'completed';
    booking.completedAt = new Date();
    await booking.save();

    res.status(200).json({
      message: 'Booking completed',
      booking
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
