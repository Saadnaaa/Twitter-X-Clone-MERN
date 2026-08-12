import { api } from "./axios";

export const getProfile = async (username) => {
  const res = await api.get(`/user/profile/${username}`);
  return res.data;
};

export const updateProfile = async (data) => {
  const res = await api.post("/user/update", data);
  return res.data;
};

export const followUnfollowUser = async (id) => {
  const res = await api.post(`/user/follow/${id}`);
  return res.data;
};

export const getSuggestedUsers = async () => {
  const res = await api.get("/user/suggested");
  return res.data;
};

export const getFollowers = async (username) => {
  const res = await api.get(`/user/followers/${username}`);
  return res.data;
};

export const getFollowings = async (username) => {
  const res = await api.get(`/user/followings/${username}`);
  return res.data;
};

