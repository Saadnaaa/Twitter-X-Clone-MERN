import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  followUnfollowUser,
  getProfile,
  getSuggestedUsers,
  updateProfile,
} from "../api/userApi";

export const useUsers = (username) => {
  const queryClient = useQueryClient();

  // GET PROFILE
  const profileQuery = useQuery({
    queryKey: ["profile", username],
    queryFn: () => getProfile(username),
    retry: false,
    enabled: !!username,
  });

  //   UPDATE PROFILE
  const updateProfileMutation = useMutation({
    mutationFn: updateProfile,
    onSuccess: (data) => {
      queryClient.setQueryData("authUser", data);
    },
  });

  //   FOLLOW / UNFLLOW
  const followMutation = useMutation({
    mutationFn: followUnfollowUser,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["profile", username],
      });

      queryClient.invalidateQueries({
        queryKey: ["suggestedUsers"],
      });
    },
  });

  // Suggested users
  const suggestedUsersQuery = useQuery({
    queryKey: ["suggestedUsers"],

    queryFn: getSuggestedUsers,
  });

  return {
    profileQuery,

    updateProfileMutation,

    followMutation,

    suggestedUsersQuery,
  };
};
