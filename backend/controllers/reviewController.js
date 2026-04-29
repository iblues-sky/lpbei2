import Review from '../models/Review.js';
import Booking from '../models/Booking.js';
import User from '../models/User.js';

export const createReview = async (req, res) => {
  try {
    const { bookingId, rating, title, comment, categories, isAnonymous, images } = req.body;

    const booking = await Booking.findById(bookingId);

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    // Determine who is reviewing whom
    let reviewer, reviewee;
    if (booking.creator.toString() === req.user.id) {
      reviewer = booking.creator;
      reviewee = booking.vendor;
    } else if (booking.vendor.toString() === req.user.id) {
      reviewer = booking.vendor;
      reviewee = booking.creator;
    } else {
      return res.status(403).json({ message: 'Not authorized' });
    }

    // Check if review already exists
    const existingReview = await Review.findOne({ booking: bookingId, reviewer });
    if (existingReview) {
      return res.status(400).json({ message: 'Review already exists' });
    }

    const review = new Review({
      booking: bookingId,
      reviewer,
      reviewee,
      rating,
      title,
      comment,
      categories,
      isAnonymous,
      images: images || []
    });

    await review.save();

    // Update reviewer's rating
    const allReviews = await Review.find({ reviewee });
    const avgRating = (allReviews.reduce((sum, r) => sum + r.rating, 0) / allReviews.length).toFixed(1);

    await User.findByIdAndUpdate(reviewee, {
      rating: avgRating,
      reviewCount: allReviews.length
    });

    await review.populate([
      { path: 'reviewer', select: 'firstName lastName profileImage' },
      { path: 'reviewee', select: 'firstName lastName' }
    ]);

    res.status(201).json({
      message: 'Review created successfully',
      review
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getReviewsForUser = async (req, res) => {
  try {
    const reviews = await Review.find({ reviewee: req.params.userId })
      .populate('reviewer', 'firstName lastName profileImage')
      .populate('booking', 'event service')
      .sort({ createdAt: -1 });

    res.status(200).json({ reviews });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateReview = async (req, res) => {
  try {
    const review = await Review.findById(req.params.id);

    if (!review) {
      return res.status(404).json({ message: 'Review not found' });
    }

    if (review.reviewer.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    const updatedReview = await Review.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    ).populate([
      { path: 'reviewer', select: 'firstName lastName profileImage' },
      { path: 'reviewee', select: 'firstName lastName' }
    ]);

    res.status(200).json({
      message: 'Review updated successfully',
      review: updatedReview
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteReview = async (req, res) => {
  try {
    const review = await Review.findById(req.params.id);

    if (!review) {
      return res.status(404).json({ message: 'Review not found' });
    }

    if (review.reviewer.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    await Review.findByIdAndDelete(req.params.id);

    // Update reviewer's rating
    const allReviews = await Review.find({ reviewee: review.reviewee });
    const avgRating = allReviews.length > 0 ? (allReviews.reduce((sum, r) => sum + r.rating, 0) / allReviews.length).toFixed(1) : 0;

    await User.findByIdAndUpdate(review.reviewee, {
      rating: avgRating,
      reviewCount: allReviews.length
    });

    res.status(200).json({ message: 'Review deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
