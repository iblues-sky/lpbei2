import mongoose from 'mongoose';

const eventSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  eventType: { 
    type: String, 
    enum: ['wedding', 'birthday', 'corporate', 'anniversary', 'other'],
    required: true 
  },
  date: { type: Date, required: true },
  location: { type: String, required: true },
  city: { type: String, required: true },
  guestCount: { type: Number, required: true },
  budget: { type: Number, required: true },
  creator: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User',
    required: true 
  },
  status: {
    type: String,
    enum: ['draft', 'published', 'ongoing', 'completed', 'cancelled'],
    default: 'draft'
  },
  images: [{ type: String }],
  requirements: [{ type: String }],
  vendorsBooked: [{ 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Booking'
  }],
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

export default mongoose.model('Event', eventSchema);
