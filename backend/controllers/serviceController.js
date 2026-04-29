import Service from '../models/Service.js';

export const createService = async (req, res) => {
  try {
    const { category, title, description, price, pricePerUnit, images, serviceArea, experience, availability, highlights, portfolio } = req.body;

    const service = new Service({
      vendor: req.user.id,
      category,
      title,
      description,
      price,
      pricePerUnit: pricePerUnit || 'per event',
      images: images || [],
      serviceArea: serviceArea || [],
      experience,
      availability: availability || {},
      highlights: highlights || [],
      portfolio: portfolio || []
    });

    await service.save();
    await service.populate('vendor', 'firstName lastName profileImage rating');

    res.status(201).json({
      message: 'Service created successfully',
      service
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getServices = async (req, res) => {
  try {
    const { category, minPrice, maxPrice, city, rating } = req.query;
    let query = { isActive: true };

    if (category) query.category = category;
    if (minPrice) query.price = { $gte: minPrice };
    if (maxPrice) query.price = { ...query.price, $lte: maxPrice };
    if (city) query.serviceArea = city;
    if (rating) query.rating = { $gte: rating };

    const services = await Service.find(query)
      .populate('vendor', 'firstName lastName profileImage rating reviewCount')
      .sort({ rating: -1, createdAt: -1 });

    res.status(200).json({ services });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getServiceById = async (req, res) => {
  try {
    const service = await Service.findById(req.params.id)
      .populate('vendor', 'firstName lastName profileImage rating reviewCount bio phone address city');

    if (!service) {
      return res.status(404).json({ message: 'Service not found' });
    }

    res.status(200).json({ service });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateService = async (req, res) => {
  try {
    let service = await Service.findById(req.params.id);

    if (!service) {
      return res.status(404).json({ message: 'Service not found' });
    }

    if (service.vendor.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    service = await Service.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    ).populate('vendor', 'firstName lastName profileImage');

    res.status(200).json({
      message: 'Service updated successfully',
      service
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteService = async (req, res) => {
  try {
    const service = await Service.findById(req.params.id);

    if (!service) {
      return res.status(404).json({ message: 'Service not found' });
    }

    if (service.vendor.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    await Service.findByIdAndDelete(req.params.id);

    res.status(200).json({ message: 'Service deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getVendorServices = async (req, res) => {
  try {
    const services = await Service.find({ vendor: req.user.id })
      .populate('vendor', 'firstName lastName profileImage')
      .sort({ createdAt: -1 });

    res.status(200).json({ services });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
