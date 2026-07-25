// Custom application error class
export class AppError extends Error {
  public readonly statusCode: number;
  public readonly isOperational: boolean;
  public readonly code: string;

  constructor(message: string, statusCode: number = 500, code: string = 'INTERNAL_ERROR', isOperational: boolean = true) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = isOperational;
    this.code = code;
    Error.captureStackTrace(this, this.constructor);
  }

  static badRequest(message: string, code = 'BAD_REQUEST') { return new AppError(message, 400, code); }
  static unauthorized(message: string, code = 'UNAUTHORIZED') { return new AppError(message, 401, code); }
  static forbidden(message: string, code = 'FORBIDDEN') { return new AppError(message, 403, code); }
  static notFound(message: string, code = 'NOT_FOUND') { return new AppError(message, 404, code); }
  static tooManyRequests(message: string, code = 'RATE_LIMIT') { return new AppError(message, 429, code); }
  static aiError(message: string, code = 'AI_ERROR') { return new AppError(message, 503, code); }
  static databaseError(message: string, code = 'DB_ERROR') { return new AppError(message, 503, code); }
  static translationError(message: string, code = 'TRANSLATION_ERROR') { return new AppError(message, 503, code); }
}
