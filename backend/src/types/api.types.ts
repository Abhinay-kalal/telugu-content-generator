import { Request } from 'express';

export interface ApiError {
  code: string;
  details?: unknown;
}

export interface ApiResponse<T = any> {
  success: boolean;
  message: string;
  data?: T;
  error?: ApiError;
}

export interface PaginatedResponse<T = any> extends ApiResponse<T[]> {
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface RequestWithUser extends Request {
  user?: {
    id: string;
    email: string;
  };
}
