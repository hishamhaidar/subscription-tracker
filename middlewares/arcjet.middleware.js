import aj from '../config/arcjet.config.js';

const arcjetMiddleware = async (req, res, next) => {
  try {
    const decision = await aj.protect(req, {
      requested: 1,
    });
    if (decision.isDenied()) {
      console.log('Request denied by Arcjet:', decision);
      if (decision.reason.isRateLimit()) {
        return res
          .status(429)
          .json({ message: 'Too many requests, please try again later' });
      }
      if (decision.reason.isBot()) {
        return res
          .status(403)
          .json({ message: 'Access denied - BOT DETECTED' });
      }
      return res.status(403).json({ message: 'Access denied' });
    }
    next();
  } catch (error) {
    next(error);
  }
};

export default arcjetMiddleware;
