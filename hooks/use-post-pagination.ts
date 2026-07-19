import { postsService } from "@/services/posts";
import { keepPreviousData, useQuery } from "@tanstack/react-query";

export function usePostPagination({ page }: { page: number }) {
  return useQuery({
    queryKey: ["posts", "pagination", page],
    queryFn: () => postsService.getByPage(page),
    placeholderData: keepPreviousData,
    staleTime: 60 * 1000,
  });
}
