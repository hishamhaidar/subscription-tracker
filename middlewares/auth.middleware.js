import { JWT_SECRET } from '../config/env.js';
import jwt from 'jsonwebtoken';
import User from '../models/user.models.js';

const authorize = async (req, res, next) => {
  const authHeader = req.headers.authorization;
  try {
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return next({
        statusCode: 401,
        message: 'Authorization header missing or malformed',
      });
    }
    const token = authHeader.split(' ')[1];
    const decoded = jwt.verify(token, JWT_SECRET);

    if (!decoded || !decoded.userId) {
      return next({ statusCode: 401, message: 'Invalid token payload' });
    }
    const user = await User.findById(decoded.userId);
    if (!user) {
      return next({ statusCode: 404, message: 'User not found' });
    }
    req.user = { id: decoded.userId };
    next();
  } catch (error) {
    return next({ statusCode: 401, message: 'Invalid or expired token' });
  }
};
export default authorize;
