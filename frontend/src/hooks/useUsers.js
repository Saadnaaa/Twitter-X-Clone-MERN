import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  followUnfollowUser,
  getFollowers,
  getFollowings,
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

  // Followers list
  const followersQuery = useQuery({
    queryKey: ["followers", username],
    queryFn: () => getFollowers(username),
    enabled: !!username,
  });

  // Followings list
  const followingsQuery = useQuery({
    queryKey: ["followings", username],
    queryFn: () => getFollowings(username),
    enabled: !!username,
  });

  return {
    profileQuery,
    updateProfileMutation,
    followMutation,
    suggestedUsersQuery,
    followersQuery,
    followingsQuery,
  };
};
