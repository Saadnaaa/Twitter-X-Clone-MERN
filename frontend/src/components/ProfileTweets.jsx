import { useState } from "react";
import TweetCard from "./TweetCard";
import { HiOutlineDocumentText, HiHeart } from "react-icons/hi";

const TABS = [
  { key: "tweets", label: "Tweets" },
  { key: "likes", label: "Likes" },
];

function EmptyState({ type }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-8 text-center">
      <div className="w-16 h-16 rounded-full bg-slate-100 dark:bg-slate-900 flex items-center justify-center mb-4">
        {type === "likes" ? (
          <HiHeart className="text-3xl text-slate-400 dark:text-slate-600" />
        ) : (
          <HiOutlineDocumentText className="text-3xl text-slate-400 dark:text-slate-600" />
        )}
      </div>
      <h3 className="text-xl font-extrabold text-slate-900 dark:text-white mb-1">
        {type === "likes" ? "No liked tweets yet" : "No tweets yet"}
      </h3>
      <p className="text-sm text-slate-500 dark:text-slate-400 max-w-xs leading-relaxed">
        {type === "likes"
          ? "Tweets this account likes will show up here."
          : "When this account posts, their tweets will show up here."}
      </p>
    </div>
  );
}

function FeedSection({ query, type, user, deleteTweetMutation, likeUnlikeTweetMutation, commentMutation }) {
  if (query.isLoading) {
    return (
      <div className="flex items-center justify-center py-12 text-slate-400 dark:text-slate-500 text-sm">
        Loading…
      </div>
    );
  }

  if (query.isError) {
    return (
      <div className="px-4 py-10 text-center">
        <p className="text-sm text-red-500 font-medium">
          {query.error?.response?.data?.message || "Failed to load tweets"}
        </p>
      </div>
    );
  }

  if (!query.data || query.data.length === 0) {
    return <EmptyState type={type} />;
  }

  return query.data.map((tweet) => (
    <TweetCard
      key={tweet._id}
      tweet={tweet}
      user={user}
      deleteTweetMutation={deleteTweetMutation}
      likeUnlikeTweetMutation={likeUnlikeTweetMutation}
      commentMutation={commentMutation}
    />
  ));
}

function ProfileTweets({
  userTweetsQuery,
  likedTweetsQuery,
  user,
  deleteTweetMutation,
  likeUnlikeTweetMutation,
  commentMutation,
}) {
  const [activeTab, setActiveTab] = useState("tweets");

  return (
    <div>
      {/* ── Tab Bar ── */}
      <div className="sticky top-[57px] z-10 flex border-b border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-black/90 backdrop-blur-md">
        {TABS.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`flex-1 py-3.5 text-sm font-semibold transition-colors relative ${
              activeTab === tab.key
                ? "text-slate-900 dark:text-white"
                : "text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-900/40"
            }`}
          >
            {tab.label}
            {/* Active indicator */}
            {activeTab === tab.key && (
              <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-12 h-1 rounded-full bg-sky-500" />
            )}
          </button>
        ))}
      </div>

      {/* ── Feed Content ── */}
      {activeTab === "tweets" ? (
        <FeedSection
          query={userTweetsQuery}
          type="tweets"
          user={user}
          deleteTweetMutation={deleteTweetMutation}
          likeUnlikeTweetMutation={likeUnlikeTweetMutation}
          commentMutation={commentMutation}
        />
      ) : (
        <FeedSection
          query={likedTweetsQuery}
          type="likes"
          user={user}
          deleteTweetMutation={deleteTweetMutation}
          likeUnlikeTweetMutation={likeUnlikeTweetMutation}
          commentMutation={commentMutation}
        />
      )}
    </div>
  );
}

export default ProfileTweets;
