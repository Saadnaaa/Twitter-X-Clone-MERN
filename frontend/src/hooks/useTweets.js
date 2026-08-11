import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  commentOnTweet,
  createTweet,
  deleteTweet,
  getAllTweets,
  getFollowingsTweets,
  getLikedTweets,
  getUserTweets,
  likeUnlikeTweet,
} from "../api/tweetApi";

export const useTweets = (username, userId) => {
  const query = useQueryClient();

  const tweetsQuery = useQuery({
    queryKey: ["tweets"],
    queryFn: getAllTweets,
  });

  const followingTweetsQuery = useQuery({
    queryKey: ["followingTweets"],
    queryFn: getFollowingsTweets,
  });

  const userTweetsQuery = useQuery({
    queryKey: ["userTweets", username],
    queryFn: () => getUserTweets(username),
    enabled: !!username,
  });

  const likedTweetsQuery = useQuery({
    queryKey: ["likedTweets", userId],
    queryFn: () => getLikedTweets(userId),
    enabled: !!userId,
  });

  const createTweetMutation = useMutation({
    mutationFn: createTweet,
    onSuccess: () => {
      query.invalidateQueries({
        queryKey: ["tweets"],
      });
    },
  });

  const deleteTweetMutation = useMutation({
    mutationFn: deleteTweet,
    onSuccess: () => {
      query.invalidateQueries({
        queryKey: ["tweets"],
      });
    },
  });

  const likeUnlikeTweetMutation = useMutation({
    mutationFn: likeUnlikeTweet,

    onSuccess: () => {
      query.invalidateQueries({
        queryKey: ["tweets"],
      });

      query.invalidateQueries({
        queryKey: ["likedTweets"],
      });

      query.invalidateQueries({
        queryKey: ["likedTweets", userId],
      });
    },
  });

  const commentMutation = useMutation({
    mutationFn: ({ tweetId, text }) => commentOnTweet({ tweetId, text }),
    onSuccess: () => {
      query.invalidateQueries({
        queryKey: ["tweets"],
      });
    },
  });

  return {
    tweetsQuery,
    createTweetMutation,
    deleteTweetMutation,
    likeUnlikeTweetMutation,
    commentMutation,
    followingTweetsQuery,
    likedTweetsQuery,
    userTweetsQuery,
  };
};
