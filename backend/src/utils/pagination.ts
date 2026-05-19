export interface PaginationParams {
  page?: string;
  limit?: string;
}

export const getPaginationData = (params: PaginationParams) => {
  const pageNum = parseInt(params.page || '1', 10);
  const limitNum = parseInt(params.limit || '10', 10);
  const skip = (pageNum - 1) * limitNum;

  return {
    page: pageNum,
    limit: limitNum,
    skip,
  };
};
