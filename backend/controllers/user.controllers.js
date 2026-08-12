import { Notification } from "../models/notification.model.js";
import { User } from "../models/user.model.js";
import bcrypt from "bcryptjs";
import { v2 as cloudinary } from "cloudinary";

export const getFollowers = async (req, res) => {
  try {
    const { username } = req.params;
    const user = await User.findOne({ username })
      .select("followers")
      .populate("followers", "-password");
    if (!user) return res.status(404).json({ message: "User not found" });
    return res.status(200).json(user.followers);
  } catch (error) {
    console.log("error in getFollowers", error);
    return res.status(500).json({ message: "internal server error" });
  }
};

export const getFollowings = async (req, res) => {
  try {
    const { username } = req.params;
    const user = await User.findOne({ username })
      .select("followings")
      .populate("followings", "-password");
    if (!user) return res.status(404).json({ message: "User not found" });
    return res.status(200).json(user.followings);
  } catch (error) {
    console.log("error in getFollowings", error);
    return res.status(500).json({ message: "internal server error" });
  }
};



export const getUserProfile = async (req, res) => {
  try {
    const { username } = req.params;
    const user = await User.findOne({ username }).select("-password");
    if (!user) return res.status(404).json({ message: "user not found" });
    return res.status(200).json(user);
  } catch (error) {
    console.log("error in getting user profile", error);
    return res.status(500).json({ message: "internal server error" });
  }
};

export const getSuggestedUsers = async (req, res) => {
  try {
    const userId = req.user._id;
    const currentUser = await User.findById(userId).select("followings");
    if (!currentUser)
      return res.status(404).json({ message: "user not found" });

    const userFollowingsList = currentUser?.followings || [];

    const suggestedUsers = await User.aggregate([
      {
        $match: {
          _id: {
            $ne: userId,
            $nin: userFollowingsList,
          },
        },
      },
      {
        $sample: { size: 5 },
      },
      {
        $project: {
          password: 0,
        },
      },
    ]);

    return res.status(200).json(suggestedUsers);
  } catch (error) {
    console.log("error in getting suggested users", error);
    return res.status(500).json({ message: "internal server error" });
  }
};

export const followUnfollowUser = async (req, res) => {
  try {
    const { id } = req.params;
    const userToModify = await User.findById(id);
    const loggedInUser = req.user;
    if (!userToModify || !loggedInUser)
      return res.status(404).json({ message: "user not found" });

    if (userToModify._id.toString() === loggedInUser._id.toString())
      return res.status(400).json({ message: "you cannot follow yourself" });

    const isFollowing = loggedInUser.followings.includes(userToModify._id);

    if (isFollowing) {
      //unfollow
      await User.findByIdAndUpdate(userToModify._id, {
        $pull: { followers: loggedInUser._id },
      });
      await User.findByIdAndUpdate(loggedInUser._id, {
        $pull: { followings: userToModify._id },
      });
      return res
        .status(200)
        .json({ message: `you unfollowed ${userToModify.fullname}` });
    } else {
      //follow
      await User.findByIdAndUpdate(userToModify._id, {
        $push: { followers: loggedInUser._id },
      });
      await User.findByIdAndUpdate(loggedInUser._id, {
        $push: { followings: userToModify._id },
      });

      const newNotification = new Notification({
        type: "follow",
        message: `${loggedInUser.fullname} started following you.`,
        from: loggedInUser._id,
        to: userToModify._id,
      });
      await newNotification.save();

      return res
        .status(200)
        .json({ message: `you followed ${userToModify.fullname}` });
    }
  } catch (error) {
    console.log("error in followUnfollowUser", error);
    return res.status(500).json({ message: "internal server error" });
  }
};

export const updateUserProfile = async (req, res) => {
  try {
    const {
      fullname,
      bio,
      link,
      currentPassword,
      newPassword,
      username,
      location,
      email,
    } = req.body;
    let { profileImg, coverImg } = req.body;
    const userId = req.user._id;

    let user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: "User not found" });

    // Handle Password Update
    if (currentPassword || newPassword) {
      if (!currentPassword || !newPassword) {
        return res
          .status(400)
          .json({ message: "Both current and new passwords are required" });
      }

      const isMatch = await bcrypt.compare(currentPassword, user.password);
      if (!isMatch)
        return res.status(400).json({ message: "Incorrect current password" });

      if (newPassword.length < 8) {
        return res
          .status(400)
          .json({ message: "Password must be at least 8 characters long" });
      }

      const salt = await bcrypt.genSalt(10);
      user.password = await bcrypt.hash(newPassword, salt);
    }

    // Handle Email Update
    if (email) {
      const isAlreadyTaken = await User.findOne({ email });
      if (
        isAlreadyTaken &&
        isAlreadyTaken._id.toString() !== user._id.toString()
      ) {
        return res.status(400).json({ message: "Email already taken" });
      }
      user.email = email;
    }

    // Handle Username Update
    if (username) {
      const isAlreadyTaken = await User.findOne({ username });
      if (
        isAlreadyTaken &&
        isAlreadyTaken._id.toString() !== user._id.toString()
      ) {
        return res.status(400).json({ message: "Username already taken" });
      }
      user.username = username;
    }

    // Handle Profile Image Update
    if (profileImg) {
      if (user.profileImg) {
        const imgId = user.profileImg.split("/").pop().split(".")[0];
        await cloudinary.uploader
          .destroy(imgId)
          .catch((err) => console.log("Cloudinary destroy error:", err));
      }
      const uploadedResponse = await cloudinary.uploader.upload(profileImg);
      user.profileImg = uploadedResponse.secure_url;
    }

    // Handle Cover Image Update
    if (coverImg) {
      if (user.coverImg) {
        const imgId = user.coverImg.split("/").pop().split(".")[0];
        await cloudinary.uploader
          .destroy(imgId)
          .catch((err) => console.log("Cloudinary destroy error:", err));
      }
      const uploadedResponse = await cloudinary.uploader.upload(coverImg);
      user.coverImg = uploadedResponse.secure_url;
    }

    user.bio = bio ?? user.bio;
    user.location = location ?? user.location;
    user.link = link ?? user.link;
    user.fullname = fullname ?? user.fullname;

    await user.save();
    user.password = null;

    return res.status(200).json(user);
  } catch (error) {
    console.log("Error in updateUserProfile controller:", error);
    return res
      .status(500)
      .json({ message: error.message || "Internal server error" });
  }
};
