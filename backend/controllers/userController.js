import User from '../models/User.js';
import Review from '../models/Review.js';

export const getUserProfile = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('-password');
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    const reviews = await Review.find({ reviewee: user._id }).populate('reviewer', 'firstName lastName profileImage');

    res.status(200).json({
      user,
      reviews
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateUserProfile = async (req, res) => {
  try {
    const { firstName, lastName, bio, phone, address, city, state, zipCode, profileImage } = req.body;

    const user = await User.findByIdAndUpdate(
      req.user.id,
      {
        firstName,
        lastName,
        bio,
        phone,
        address,
        city,
        state,
        zipCode,
        profileImage,
        updatedAt: Date.now()
      },
      { new: true }
    ).select('-password');

    res.status(200).json({
      message: 'Profile updated successfully',
      user
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateBankDetails = async (req, res) => {
  try {
    const { accountHolder, accountNumber, bankName, ifscCode } = req.body;

    const user = await User.findByIdAndUpdate(
      req.user.id,
      {
        bankDetails: {
          accountHolder,
          accountNumber,
          bankName,
          ifscCode
        }
      },
      { new: true }
    ).select('-password');

    res.status(200).json({
      message: 'Bank details updated',
      user
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
