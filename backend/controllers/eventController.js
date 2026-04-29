import Event from '../models/Event.js';

export const createEvent = async (req, res) => {
  try {
    const { title, description, eventType, date, location, city, guestCount, budget, images, requirements } = req.body;

    const event = new Event({
      title,
      description,
      eventType,
      date,
      location,
      city,
      guestCount,
      budget,
      images: images || [],
      requirements: requirements || [],
      creator: req.user.id
    });

    await event.save();
    await event.populate('creator', 'firstName lastName profileImage');

    res.status(201).json({
      message: 'Event created successfully',
      event
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getEvents = async (req, res) => {
  try {
    const { eventType, city, minBudget, maxBudget } = req.query;
    let query = { status: 'published' };

    if (eventType) query.eventType = eventType;
    if (city) query.city = new RegExp(city, 'i');
    if (minBudget) query.budget = { $gte: minBudget };
    if (maxBudget) query.budget = { ...query.budget, $lte: maxBudget };

    const events = await Event.find(query)
      .populate('creator', 'firstName lastName profileImage rating')
      .sort({ createdAt: -1 });

    res.status(200).json({ events });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getEventById = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id)
      .populate('creator', 'firstName lastName profileImage rating phone email')
      .populate({
        path: 'vendorsBooked',
        populate: [
          { path: 'service' },
          { path: 'vendor', select: 'firstName lastName profileImage rating' }
        ]
      });

    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }

    res.status(200).json({ event });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateEvent = async (req, res) => {
  try {
    let event = await Event.findById(req.params.id);

    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }

    if (event.creator.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    event = await Event.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    ).populate('creator', 'firstName lastName profileImage');

    res.status(200).json({
      message: 'Event updated successfully',
      event
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);

    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }

    if (event.creator.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    await Event.findByIdAndDelete(req.params.id);

    res.status(200).json({ message: 'Event deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getCreatorEvents = async (req, res) => {
  try {
    const events = await Event.find({ creator: req.user.id })
      .populate('creator', 'firstName lastName profileImage')
      .sort({ createdAt: -1 });

    res.status(200).json({ events });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
