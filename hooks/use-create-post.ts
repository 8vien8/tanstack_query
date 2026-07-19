import { type CreatePostInput, postsService } from "@/services/posts";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export function useCreatePost() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: CreatePostInput) => postsService.create(data),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["posts"] });
      // maybe show toast with data
    },
    onError: (error) => {
      console.log(error);
    },
    onSettled: () => {
      // equal === finaly in try-catch block
      console.log("mutation completed");
    },
  });
}
