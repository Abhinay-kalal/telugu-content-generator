import rateLimit from 'express-rate-limit';

const standardResponse = {
  success: false,
  message: 'Too many requests, please try again later.',
  error: { code: 'RATE_LIMIT_EXCEEDED' },
};

export const generalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100,
  message: standardResponse,
  standardHeaders: true,
  legacyHeaders: false,
});

export const aiLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 20,
  message: { ...standardResponse, message: 'Too many AI generation requests. Please wait a minute.' },
  standardHeaders: true,
  legacyHeaders: false,
});

export const translateLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 30,
  message: { ...standardResponse, message: 'Too many translation requests.' },
  standardHeaders: true,
  legacyHeaders: false,
});
