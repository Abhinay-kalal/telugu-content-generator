export function successResponse<T>(data: T, message: string = 'Success', statusCode: number = 200) {
  return { success: true, message, data, statusCode };
}

export function errorResponse(message: string, error?: unknown, statusCode: number = 500) {
  return { success: false, message, error, statusCode };
}

export function paginatedResponse<T>(data: T[], total: number, page: number, limit: number, message: string = 'Success') {
  return {
    success: true,
    message,
    data,
    pagination: {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit)
    }
  };
}
