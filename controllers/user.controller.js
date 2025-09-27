import User from '../models/user.models.js';

export const getAllUsers = async (req, res, next) => {
  try {
    const users = await User.find().select('-password'); // Exclude passwords
    res.status(200).json({
      success: true,
      message: 'Users retrieved successfully',
      users,
    });
  } catch (error) {
    next(error);
  }
};

export const getUserById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const user = await User.findById(id).select('-password');
    if (!user) {
      next({ statusCode: 404, message: 'User not found' });
      return;
    }
    res.status(200).json({
      success: true,
      message: 'User retrieved successfully',
      user,
    });
  } catch (error) {
    next(error);
  }
};
