import express from 'express';
import { protectRoute } from '../middlware/protectRoute.js';
import { followUnfollowUser, getSuggestedUsers, getUserProfile, updateUserProfile } from '../controllers/user.controllers.js';

export const userRouter = express.Router();

userRouter.get('/profile/:username' , protectRoute , getUserProfile)
userRouter.get('/suggested' , protectRoute, getSuggestedUsers)
userRouter.post('/follow/:id' , protectRoute , followUnfollowUser)
userRouter.post('/update' , protectRoute , updateUserProfile)
