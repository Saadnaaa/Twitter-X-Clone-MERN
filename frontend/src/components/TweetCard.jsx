import { useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

import Comment from "./Comment";

function TweetCard({
  tweet,
  user,
  deleteTweetMutation,
  likeUnlikeTweetMutation,
  commentMutation,
}) {
  const navigate = useNavigate();

  const [commentText, setCommentText] = useState("");

  // Delete
  const handleDeleteTweet = () => {
    deleteTweetMutation.mutate(tweet._id, {
      onSuccess: () => {
        toast.success("Tweet deleted successfully");
      },

      onError: (error) => {
        toast.error(error.response?.data?.message || "Failed to delete tweet");
      },
    });
  };

  // Like / Unlike
  const handleLikeUnlikeTweet = () => {
    likeUnlikeTweetMutation.mutate(tweet._id, {
      onSuccess: (response) => {
        toast.success(response.message);
      },

      onError: (error) => {
        toast.error(error.response?.data?.message || "Failed to like tweet");
      },
    });
  };

  // Comment
  const handleComment = () => {
    if (!commentText.trim()) {
      toast.error("Comment cannot be empty");
      return;
    }

    commentMutation.mutate(
      {
        tweetId: tweet._id,
        text: commentText,
      },
      {
        onSuccess: () => {
          toast.success("Comment added successfully");
          setCommentText("");
        },

        onError: (error) => {
          toast.error(error.response?.data?.message || "Failed to add comment");
        },
      },
    );
  };

  return (
    <div>
      <hr />

      {/* User */}
      <div onClick={() => navigate(`/profile/${tweet.user?.username}`)}>
        <h3>{tweet.user?.fullname}</h3>

        <p>@{tweet.user?.username}</p>
      </div>

      {/* Tweet */}
      {tweet.text && <p>{tweet.text}</p>}

      {tweet.img && <img src={tweet.img} alt="Tweet" width="300" />}

      {/* Like */}
      <p>Likes: {tweet.likes?.length || 0}</p>

      <button
        onClick={handleLikeUnlikeTweet}
        disabled={likeUnlikeTweetMutation.isPending}
      >
        {tweet.likes?.includes(user?._id) ? "Unlike" : "Like"}
      </button>

      {/* Comments */}
      <p>Comments: {tweet.comments?.length || 0}</p>

      <input
        type="text"
        placeholder="Write a comment..."
        value={commentText}
        onChange={(e) => setCommentText(e.target.value)}
      />

      <button onClick={handleComment} disabled={commentMutation.isPending}>
        {commentMutation.isPending ? "Commenting..." : "Comment"}
      </button>

      {/* Comment List */}
      {tweet.comments?.map((comment) => (
        <Comment key={comment._id} comment={comment} />
      ))}

      {/* Delete */}
      {tweet.user?._id === user?._id && (
        <button
          onClick={handleDeleteTweet}
          disabled={deleteTweetMutation.isPending}
        >
          {deleteTweetMutation.isPending ? "Deleting..." : "Delete"}
        </button>
      )}
    </div>
  );
}

export default TweetCard;
