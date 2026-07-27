import express from "express";
import { protectRoute } from "../middlware/protectRoute.js";
import {
  commentOnTweet,
  createTweet,
  deleteTweet,
  getAllTweets,
  getFollowingTweets,
  getLikedTweets,
  getUserTweets,
  likeUnlikeTweet,
} from "../controllers/tweet.controllers.js";

export const tweetRoutes = express.Router();

tweetRoutes.get("/all", protectRoute, getAllTweets);
tweetRoutes.get("/followings", protectRoute, getFollowingTweets);
tweetRoutes.get("/user/:username", protectRoute, getUserTweets);
tweetRoutes.get("/likes/:id", protectRoute, getLikedTweets);
tweetRoutes.post("/create", protectRoute, createTweet);
tweetRoutes.delete("/:id", protectRoute, deleteTweet);
tweetRoutes.post("/comment/:id", protectRoute, commentOnTweet);
tweetRoutes.post("/like/:id", protectRoute, likeUnlikeTweet);
