import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getMe, loginUser, signupUser, logoutUser } from "../api/authApi";

export const useAuth = () => {
  const queryClient = useQueryClient();

  // 1. QUERY: Check if user is already logged in
  const {
    data: user,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["authUser"],
    queryFn: getMe,
    retry: false, // Don't retry if the user is unauthenticated
  });

  // 2. MUTATION: Log in user & save profile to cache
  const loginMutation = useMutation({
    mutationFn: loginUser,
    onSuccess: (data) => {
      queryClient.setQueryData(["authUser"], data);
    },
  });

  // 3. MUTATION: Sign up new user & auto-login
  const signupMutation = useMutation({
    mutationFn: signupUser,
    onSuccess: (data) => {
      queryClient.setQueryData(["authUser"], data);
    },
  });

  // 4. MUTATION: Log out user & clear cache
  const logoutMutation = useMutation({
    mutationFn: logoutUser,
    onSuccess: () => {
      queryClient.setQueryData(["authUser"], null);
    },
  });

  // 5. Clean, structured return statement
  return {
    // Auth State
    user,
    isLoading,
    isError,
    error,

    // Auth Actions
    loginMutation,
    signupMutation,
    logoutMutation,
  };
};
