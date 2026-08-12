import { useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import {
  HiOutlineLogout,
  HiOutlineSparkles,
  HiOutlineUserGroup,
} from "react-icons/hi";

import { useAuth } from "../hooks/useAuth";
import { useUsers } from "../hooks/useUsers";
import { useTweets } from "../hooks/useTweets";

import TweetComposer from "../components/TweetComposer";
import TweetCard from "../components/TweetCard";
import SuggestedUser from "../components/SuggestedUser";

const FEED_TABS = [
  { key: "forYou", label: "For You" },
  { key: "following", label: "Following" },
];

function SkeletonLoader() {
  return (
    <div className="divide-y divide-slate-200 dark:divide-slate-800">
      {[1, 2, 3, 4].map((n) => (
        <div key={n} className="p-4 flex space-x-3 animate-pulse">
          <div className="w-10 h-10 bg-slate-200 dark:bg-slate-800 rounded-full flex-shrink-0" />
          <div className="flex-1 space-y-2">
            <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-1/4" />
            <div className="h-3 bg-slate-200 dark:bg-slate-800 rounded w-full" />
            <div className="h-3 bg-slate-200 dark:bg-slate-800 rounded w-3/4" />
          </div>
        </div>
      ))}
    </div>
  );
}

function Home() {
  const navigate = useNavigate();
  const [feedTab, setFeedTab] = useState("forYou");

  const { user, logoutMutation } = useAuth();
  const { suggestedUsersQuery } = useUsers();
  const {
    tweetsQuery,
    createTweetMutation,
    deleteTweetMutation,
    likeUnlikeTweetMutation,
    commentMutation,
    followingTweetsQuery,
  } = useTweets(user?.username, user?._id || user?.id);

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

  // Active query based on selected tab
  const activeQuery = feedTab === "forYou" ? tweetsQuery : followingTweetsQuery;

  // Empty state for Following tab
  const isFollowingEmpty =
    feedTab === "following" &&
    !followingTweetsQuery.isLoading &&
    (followingTweetsQuery.data?.length === 0 ||
      followingTweetsQuery.error?.response?.status === 400 ||
      followingTweetsQuery.error?.response?.data?.message ===
        "Follow people to see their tweets");

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-black text-slate-900 dark:text-white">
      <div className="max-w-7xl mx-auto flex justify-center">
        {/* Main Feed */}
        <main className="w-full max-w-2xl border-x border-slate-200 dark:border-slate-800 bg-white dark:bg-black min-h-screen">
          {/* ── Sticky Header ── */}
          <header className="sticky top-0 z-20 backdrop-blur-md bg-white/80 dark:bg-black/80 border-b border-slate-200 dark:border-slate-800">
            {/* Title row */}
            <div className="px-4 py-3 flex items-center justify-between">
              <h1 className="text-xl font-bold tracking-tight">Home</h1>
              {user && (
                <button
                  onClick={handleLogout}
                  disabled={logoutMutation.isPending}
                  className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-900 text-slate-500 hover:text-red-500 transition-colors"
                  title="Logout"
                >
                  <HiOutlineLogout className="text-xl" />
                </button>
              )}
            </div>

            {/* ── Feed Tab Bar ── */}
            <div className="flex border-b border-slate-200 dark:border-slate-800">
              {FEED_TABS.map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setFeedTab(tab.key)}
                  className={`flex-1 py-3.5 text-sm font-semibold transition-colors relative ${
                    feedTab === tab.key
                      ? "text-slate-900 dark:text-white"
                      : "text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-900/40"
                  }`}
                >
                  {tab.label}
                  {feedTab === tab.key && (
                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-14 h-1 rounded-full bg-sky-500" />
                  )}
                </button>
              ))}
            </div>
          </header>

          {/* Welcome Banner */}
          {user && (
            <div className="p-4 bg-sky-50/50 dark:bg-sky-950/20 border-b border-slate-200 dark:border-slate-800 flex items-center space-x-3">
              <div className="flex-shrink-0">
                {user.profileImg ? (
                  <img
                    src={user.profileImg}
                    alt={user.fullname}
                    className="w-10 h-10 rounded-full object-cover border border-slate-200 dark:border-slate-800"
                  />
                ) : (
                  <div className="w-10 h-10 rounded-full bg-sky-500 text-white flex items-center justify-center font-bold text-sm uppercase">
                    {user.username ? user.username[0] : "U"}
                  </div>
                )}
              </div>
              <div className="min-w-0 flex-1">
                <h2 className="text-sm font-bold truncate">
                  Welcome {user.fullname}
                </h2>
                <div className="flex items-center space-x-2 text-xs text-slate-500 dark:text-slate-400">
                  <span>{user.username}</span>
                </div>
              </div>
            </div>
          )}

          {/* Tweet Composer */}
          <TweetComposer createTweetMutation={createTweetMutation} />

          {/* ── Feed Content ── */}

          {/* Loading */}
          {activeQuery.isLoading && <SkeletonLoader />}

          {/* Error */}
          {activeQuery.isError &&
            !(
              feedTab === "following" &&
              (activeQuery.error?.response?.status === 400 ||
                activeQuery.error?.response?.data?.message ===
                  "Follow people to see their tweets")
            ) && (
              <div className="p-8 text-center text-red-500 font-medium">
                Failed to load tweets.
              </div>
            )}

          {/* Following — empty state */}
          {isFollowingEmpty && (
            <div className="flex flex-col items-center justify-center py-20 px-8 text-center">
              <div className="w-16 h-16 rounded-full bg-slate-100 dark:bg-slate-900 flex items-center justify-center mb-5">
                <HiOutlineUserGroup className="text-3xl text-slate-400 dark:text-slate-600" />
              </div>
              <h3 className="text-xl font-extrabold text-slate-900 dark:text-white mb-2">
                Follow people to see their tweets
              </h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 max-w-xs leading-relaxed mb-6">
                When you follow someone, their tweets will show up here so you
                never miss a post.
              </p>
              {/* Suggested users inline */}
              {suggestedUsersQuery.data &&
                suggestedUsersQuery.data.length > 0 && (
                  <div className="w-full max-w-sm text-left space-y-1 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden">
                    <p className="px-4 pt-3 pb-1 text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">
                      Suggested for you
                    </p>
                    {suggestedUsersQuery.data.slice(0, 4).map((u) => (
                      <SuggestedUser key={u._id} user={u} />
                    ))}
                  </div>
                )}
            </div>
          )}

          {/* For You — empty */}
          {feedTab === "forYou" &&
            !tweetsQuery.isLoading &&
            !tweetsQuery.isError &&
            tweetsQuery.data?.length === 0 && (
              <div className="p-12 text-center text-slate-500 dark:text-slate-400 font-medium">
                No tweets yet. Be the first to share something!
              </div>
            )}

          {/* Tweet list */}
          {!activeQuery.isLoading && !activeQuery.isError && (
            <div className="divide-y divide-slate-200 dark:divide-slate-800">
              {activeQuery.data?.map((tweet) => (
                <TweetCard
                  key={tweet._id}
                  tweet={tweet}
                  user={user}
                  deleteTweetMutation={deleteTweetMutation}
                  likeUnlikeTweetMutation={likeUnlikeTweetMutation}
                  commentMutation={commentMutation}
                />
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default Home;
