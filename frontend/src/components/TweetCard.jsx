import { useState } from "react";
import { HiHeart, HiChatAlt2, HiOutlineTrash } from "react-icons/hi";
import Comment from "./Comment";

function TweetCard({
  tweet,
  user,
  deleteTweetMutation,
  likeUnlikeTweetMutation,
  commentMutation,
}) {
  const [commentText, setCommentText] = useState("");
  const [showComments, setShowComments] = useState(false);

  const isOwner = user?._id === tweet.user?._id;
  const isLiked = tweet.likes?.some(
    (likeUser) => likeUser === user?._id || likeUser?._id === user?._id,
  );

  const handleLike = () => {
    if (likeUnlikeTweetMutation.isPending) return;
    likeUnlikeTweetMutation.mutate(tweet._id);
  };

  const handleDelete = () => {
    if (deleteTweetMutation.isPending) return;
    deleteTweetMutation.mutate(tweet._id);
  };

  const handleCommentSubmit = (e) => {
    e.preventDefault();
    const trimmed = commentText.trim();
    if (!trimmed) return;

    commentMutation.mutate(
      { tweetId: tweet._id, text: trimmed },
      {
        onSuccess: () => {
          setCommentText("");
        },
      },
    );
  };

  return (
    <article className="p-4 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-black">
      <div className="flex gap-3">
        <div className="flex-shrink-0">
          {tweet.user?.profileImg ? (
            <img
              src={tweet.user.profileImg}
              alt={tweet.user?.fullname || tweet.user?.username}
              className="w-11 h-11 rounded-full object-cover border border-slate-200 dark:border-slate-800"
            />
          ) : (
            <div className="w-11 h-11 rounded-full bg-sky-500 text-white flex items-center justify-center font-bold text-sm uppercase">
              {tweet.user?.username ? tweet.user.username[0] : "U"}
            </div>
          )}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="text-sm font-bold text-slate-900 dark:text-white truncate">
                {tweet.user?.fullname || tweet.user?.username || "Unknown"}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {tweet.user?.username}
              </p>
            </div>

            {isOwner && (
              <button
                type="button"
                onClick={handleDelete}
                disabled={deleteTweetMutation.isPending}
                className="text-red-500 hover:text-red-600 transition-colors"
                title="Delete tweet"
              >
                <HiOutlineTrash className="text-lg" />
              </button>
            )}
          </div>

          <p className="mt-3 text-sm leading-6 text-slate-900 dark:text-slate-100 whitespace-pre-line">
            {tweet.text}
          </p>

          {tweet.img && (
            <div className="mt-3 overflow-hidden rounded-3xl border border-slate-200 dark:border-slate-800">
              <img
                src={tweet.img}
                alt="Tweet"
                className="w-full h-auto object-cover"
              />
            </div>
          )}

          <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-slate-500 dark:text-slate-400">
            <button
              type="button"
              onClick={handleLike}
              disabled={likeUnlikeTweetMutation.isPending}
              className="flex items-center gap-1 hover:text-sky-500 transition-colors"
            >
              <HiHeart className={`text-lg ${isLiked ? "text-red-500" : ""}`} />
              <span>{tweet.likes?.length || 0}</span>
            </button>

            <button
              type="button"
              onClick={() => setShowComments((prev) => !prev)}
              className="flex items-center gap-1 hover:text-slate-700 dark:hover:text-slate-100 transition-colors"
            >
              <HiChatAlt2 className="text-lg" />
              <span>{tweet.comments?.length || 0}</span>
            </button>
          </div>

          {showComments && (
            <div className="mt-4 space-y-3">
              {tweet.comments?.map((comment) => (
                <Comment key={comment._id || comment.text} comment={comment} />
              ))}

              <form onSubmit={handleCommentSubmit} className="flex gap-2">
                <input
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  placeholder="Write a comment..."
                  className="flex-1 rounded-3xl border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-950/40 px-4 py-2 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
                <button
                  type="submit"
                  disabled={commentMutation.isPending || !commentText.trim()}
                  className="rounded-full bg-sky-500 px-4 py-2 text-sm font-semibold text-white disabled:opacity-50"
                >
                  {commentMutation.isPending ? "Posting..." : "Reply"}
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

export default TweetCard;
