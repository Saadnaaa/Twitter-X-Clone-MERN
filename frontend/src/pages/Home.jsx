import { useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { useUsers } from "../hooks/useUsers";
import { useTweets } from "../hooks/useTweets";
import TweetComposer from "../components/TweetComposer";
import TweetCard from "../components/TweetCard";
import SuggestedUser from "../components/SuggestedUser";
import NotificationCard from "../components/NotificationCard";
import Notifications from "./Notifications";
import NotificationList from "../components/NotificationList";

function Home() {
  const navigate = useNavigate();

  const { user, logoutMutation } = useAuth();
  const { suggestedUsersQuery } = useUsers();
  const {
    tweetsQuery,
    createTweetMutation,
    deleteTweetMutation,
    likeUnlikeTweetMutation,
    commentMutation,
    followingTweetsQuery,
    likedTweetsQuery,
    userTweetsQuery,
  } = useTweets(user?.username, user?._id || user?.id);

  // Logout
  const handleLogout = () => {
    logoutMutation.mutate(undefined, {
      onSuccess: () => {
        toast.success("Logged out successfully");
        navigate("/login");
      },

      onError: () => {
        toast.error("Failed to logout");
      },
    });
  };

  return (
    <div>
      <h1>Home Page</h1>

      {/* Current User */}

      {user && (
        <div>
          <h2>Welcome {user.fullname}</h2>

          <p>@{user.username}</p>

          <p>{user.location}</p>
        </div>
      )}

      <hr />

      {/* Create Tweet */}

      <TweetComposer createTweetMutation={createTweetMutation} />

      <hr />

      {/* Tweets */}

      <h2>All Tweets</h2>

      {tweetsQuery.isLoading && <p>Loading tweets...</p>}

      {tweetsQuery.isError && <p>Failed to load tweets.</p>}

      {tweetsQuery.data?.length === 0 && <p>No tweets yet.</p>}

      {tweetsQuery.data?.map((tweet) => (
        <TweetCard
          key={tweet._id}
          tweet={tweet}
          user={user}
          deleteTweetMutation={deleteTweetMutation}
          likeUnlikeTweetMutation={likeUnlikeTweetMutation}
          commentMutation={commentMutation}
        />
      ))}

      <hr />

      {/* Suggested Users */}

      <h2>Suggested Users</h2>

      {suggestedUsersQuery.isLoading && <p>Loading suggestions...</p>}

      {suggestedUsersQuery.data?.map((suggestedUser) => (
        <SuggestedUser key={suggestedUser._id} user={suggestedUser} />
      ))}
    </div>
  );
}

export default Home;
