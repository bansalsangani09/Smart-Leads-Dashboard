export interface ApiResponse<T = any> {
  success: boolean;
  message?: string;
  data?: T;
  errors?: any;
}

export interface PaginatedResponse<T> {
  leads: T[];
  pagination: {
    total: number;
    page: number;
    pages: number;
  };
}
