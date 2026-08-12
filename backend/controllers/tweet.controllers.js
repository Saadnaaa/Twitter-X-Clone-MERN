import { Notification } from "../models/notification.model.js";
import { Tweet } from "../models/tweet.model.js";
import { User } from "../models/user.model.js";
import { v2 as cloudinary } from "cloudinary";

export const createTweet = async (req, res) => {
  try {
    const { text } = req.body;
    let { img } = req.body;
    const userId = req.user._id.toString();
    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: "user not found" });

    if (!text && !img) {
      return res
        .status(400)
        .json({ message: "Tweet must contain text or image" });
    }
    if (text && text.length > 280) {
      return res
        .status(400)
        .json({ message: "Tweet text must be less than 280 characters" });
    }

    if (img) {
      const uploadedResponse = await cloudinary.uploader.upload(img);
      img = uploadedResponse.secure_url;
    }

    const tweet = new Tweet({
      user: userId,
      text,
      img,
    });
    await tweet.save();

    return res
      .status(201)
      .json({ message: "Tweet created successfully", tweet });
  } catch (error) {
    console.log("Error in createTweet controller", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const deleteTweet = async (req, res) => {
  try {
    const tweet = await Tweet.findById(req.params.id);
    if (!tweet) return res.status(404).json({ message: "Tweet not found" });

    const isOwner = tweet.user.toString() === req.user._id.toString();
    if (!isOwner)
      return res
        .status(403)
        .json({ message: "You are not authorized to delete this tweet" });
    if (tweet.img) {
      const imgId = await tweet.img.split("/").pop().split(".")[0];
      await cloudinary.uploader.destroy(imgId);
    }
    await Tweet.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "Tweet deleted successfully" });
  } catch (error) {
    console.log("Error in deleteTweet controller");
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const commentOnTweet = async (req, res) => {
  try {
    const { text } = req.body;
    const tweetId = req.params.id;
    const userId = req.user._id;
    if (!text)
      return res.status(400).json({ message: "Text field is required" });

    if (text.length > 280)
      return res
        .status(400)
        .json({ message: "Comment must be less than 280 characters" });

    const tweet = await Tweet.findById(tweetId);
    if (!tweet) return res.status(404).json({ messaage: "Tweet not found" });

    const comment = { user: userId, text };
    tweet.comments.push(comment);
    await tweet.save();

    if (tweet.user && tweet.user.toString() !== userId.toString()) {
      const notification = new Notification({
        from: userId,
        to: tweet.user,
        type: "reply",
        message: `${req.user.username} replied to your tweet`,
      });
      await notification.save();
    }

    return res.status(200).json(tweet);
  } catch (error) {
    console.log("Error in commentOnTweet controller", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const likeUnlikeTweet = async (req, res) => {
  try {
    const userId = req.user._id;
    const tweetId = req.params.id;
    const tweet = await Tweet.findById(tweetId);

    if (!tweet) return res.status(404).json({ message: "Tweet not found" });

    const isLiked = tweet.likes.includes(userId);
    if (isLiked) {
      // UNLIKE LOGIC
      await Tweet.updateOne({ _id: tweetId }, { $pull: { likes: userId } });
      await User.updateOne(
        { _id: userId },
        { $pull: { likedTweets: tweetId } },
      );
      return res.status(200).json({ message: "Tweet unliked successfully" });
    } else {
      // LIKE LOGIC
      await Tweet.updateOne({ _id: tweetId }, { $push: { likes: userId } });
      await User.updateOne(
        { _id: userId },
        { $push: { likedTweets: tweetId } },
      );

      if (tweet.user && tweet.user.toString() !== userId.toString()) {
        const notification = new Notification({
          from: userId,
          to: tweet.user,
          type: "like",
          message: `${req.user.username} liked your tweet`,
        });
        await notification.save();
      }

      return res.status(200).json({ message: "Tweet liked successfully" });
    }
  } catch (error) {
    console.log("Error in likeUnlikeTweet controller", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const getAllTweets = async (req, res) => {
  try {
    const tweets = await Tweet.find()
      .sort({ createdAt: -1 })
      .populate({ path: "user", select: "-password" })
      .populate({ path: "comments.user", select: "-password" });
    if (tweets.length === 0) {
      return res.status(200).json([]);
    }
    return res.status(200).json(tweets);
  } catch (error) {
    console.log("Error in getAllTweets controller ", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const getLikedTweets = async (req, res) => {
  try {
    const userId = req.params.id;
    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: "User not found" });

    const likedTweets = await Tweet.find({ _id: { $in: user.likedTweets } })
      .populate({
        path: "user",
        select: "-password",
      })
      .populate({
        path: "comments.user",
        select: "-password",
      });

    return res.status(200).json(likedTweets);
  } catch (error) {
    console.log("Error in getLikedTweets", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const getFollowingTweets = async (req, res) => {
  try {
    const userId = req.user._id;
    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: "User not found" });

    const followings = user.followings;
    if (followings.length === 0)
      return res.status(200).json([]);
    const followingsTweets = await Tweet.find({ user: { $in: followings } })
      .sort({ createdAt: -1 })
      .populate({ path: "user", select: "-password" })
      .populate({ path: "comments.user", select: "-password" });

    return res.status(200).json(followingsTweets);
  } catch (error) {
    console.log("Error in getFollowingTweets", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const getUserTweets = async (req, res) => {
  try {
    const { username } = req.params;
    const user = await User.findOne({ username });
    if (!user) return res.status(404).json({ message: "User not found" });
    const userTweets = await Tweet.find({ user: user._id })
      .sort({ createdAt: -1 })
      .populate({ path: "user", select: "-password" })
      .populate({ path: "comments.user", select: "-password" });

    if (userTweets.length === 0) return res.status(200).json([]);

    return res.status(200).json(userTweets);
  } catch (error) {
    console.log("Error in getUserTweets", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};
