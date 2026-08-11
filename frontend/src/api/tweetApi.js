import { api } from "./axios";

// Get all tweets
export const getAllTweets = async () => {
  const res = await api.get("/tweet/all");
  return res.data;
};

// Create new tweet
export const createTweet = async (data) => {
  const res = await api.post("/tweet/create", data);
  return res.data;
};

// Delete tweet
export const deleteTweet = async (tweetId) => {
  const res = await api.delete(`/tweet/${tweetId}`);
  return res.data;
};

// Like/Unlike tweet

export const likeUnlikeTweet = async (tweetId) => {
  const res = await api.post(`/tweet/like/${tweetId}`);
  return res.data;
};

// Comment on tweet
export const commentOnTweet = async ({ tweetId, text }) => {
  const res = await api.post(`/tweet/comment/${tweetId}`, { text });
  return res.data;
};

// Get tweets from users we are followings
export const getFollowingsTweets = async () => {
  const res = await api.get("/tweet/followings");
  return res.data;
};

// Get liked tweets
export const getLikedTweets = async (userId) => {
  const res = await api.get(`/tweet/likes/${userId}`);
  return res.data;
};

// Get user tweets
export const getUserTweets = async (username) => {
  const res = await api.get(`/tweet/user/${username}`);
  return res.data;
};
