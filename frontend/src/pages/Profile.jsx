import { useParams, useNavigate } from "react-router-dom";
import { HiArrowLeft } from "react-icons/hi";

import { useAuth } from "../hooks/useAuth";
import { useUsers } from "../hooks/useUsers";
import { useTweets } from "../hooks/useTweets";

import ProfileHeader from "../components/ProfileHeader";
import ProfileTweets from "../components/ProfileTweets";

function Profile() {
  const { username } = useParams();
  const navigate = useNavigate();

  const { user } = useAuth();

  const { profileQuery, followMutation, followersQuery, followingsQuery } =
    useUsers(username);

  const profile = profileQuery.data;

  const {
    userTweetsQuery,
    likedTweetsQuery,
    deleteTweetMutation,
    likeUnlikeTweetMutation,
    commentMutation,
  } = useTweets(username, profile?._id);

  if (profileQuery.isLoading) {
    return (
      <div className="min-h-screen bg-white dark:bg-black max-w-2xl mx-auto border-x border-slate-200 dark:border-slate-800 p-8 text-center text-slate-500">
        Loading profile...
      </div>
    );
  }

  if (profileQuery.isError) {
    return (
      <div className="min-h-screen bg-white dark:bg-black max-w-2xl mx-auto border-x border-slate-200 dark:border-slate-800 p-8 text-center">
        <p className="text-red-500 font-medium">
          {profileQuery.error?.response?.data?.message ||
            "Failed to load profile"}
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-black text-slate-900 dark:text-white">
      <div className="max-w-2xl mx-auto border-x border-slate-200 dark:border-slate-800 bg-white dark:bg-black min-h-screen">
        {/* Navigation Bar */}
        <div className="sticky top-0 z-20 backdrop-blur-md bg-white/80 dark:bg-black/80 border-b border-slate-200 dark:border-slate-800 px-4 py-2 flex items-center space-x-6">
          <button
            onClick={() => navigate(-1)}
            className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-900 text-slate-700 dark:text-slate-200 transition-colors"
            title="Back"
          >
            <HiArrowLeft className="text-lg" />
          </button>
          <div>
            <h1 className="text-lg font-bold leading-tight">
              {profile?.fullname || username}
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {username}
            </p>
          </div>
        </div>

        {/* Profile Details Header */}
        <ProfileHeader
          profile={profile}
          user={user}
          followMutation={followMutation}
          followersQuery={followersQuery}
          followingsQuery={followingsQuery}
        />

        {/* User Tweets / Likes Feed */}
        <ProfileTweets
          userTweetsQuery={userTweetsQuery}
          likedTweetsQuery={likedTweetsQuery}
          user={user}
          deleteTweetMutation={deleteTweetMutation}
          likeUnlikeTweetMutation={likeUnlikeTweetMutation}
          commentMutation={commentMutation}
        />
      </div>
    </div>
  );
}

export default Profile;
