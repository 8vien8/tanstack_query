import { PaginatedPosts, Post, postsService } from "@/services/posts";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export function useToggleLike(postId: number) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (liked: boolean) => postsService.toggleLike(postId, liked),
    onSuccess: (updatedPost) => {
      const applyUpdated = (p: Post) =>
        p.id === updatedPost.id ? updatedPost : p;

      queryClient.setQueriesData<PaginatedPosts>(
        {
          queryKey: ["posts", "pagination"],
        },
        (old) => old && { ...old, data: old.data.map(applyUpdated) },
      );

      queryClient.setQueryData<PaginatedPosts>(
        ["posts", "list"],
        (old) =>
          old && {
            ...old,
            data: old.data.map(applyUpdated),
          },
      );
    },
  });
}
