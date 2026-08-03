import { FaRegComment } from "react-icons/fa";
import { BiRepost } from "react-icons/bi";
import { FaRegHeart, FaHeart } from "react-icons/fa";
import { FaRegBookmark } from "react-icons/fa6";
import { FaTrash } from "react-icons/fa";
import { useState } from "react";
import { Link } from "react-router-dom";

const Post = ({ post }) => {
  const [comment, setComment] = useState("");
  const postOwner = post.user;
  const isLiked = false;

  const isMyPost = true;

  const formattedDate = "1h";

  const isCommenting = false;

  const handleDeletePost = () => {};

  const handlePostComment = (e) => {
    e.preventDefault();
  };

  const handleLikePost = () => {};

  return (
    <>
      <div className="flex gap-3 items-start p-4 border-b border-base-300 hover:bg-base-200/30 transition-colors duration-200">
        {/* User Avatar */}
        <div className="avatar">
          <Link
            to={`/profile/${postOwner.username}`}
            className="w-10 h-10 rounded-full overflow-hidden hover:opacity-90 transition-opacity flex-shrink-0"
          >
            <img
              src={postOwner.profileImg || "/avatar-placeholder.png"}
              alt={postOwner.fullName}
              className="w-full h-full object-cover"
            />
          </Link>
        </div>

        {/* Post Content Wrapper */}
        <div className="flex flex-col flex-1 min-w-0">
          {/* Header Info & Actions */}
          <div className="flex items-center justify-between gap-2 mb-1">
            <div className="flex items-center gap-1.5 truncate">
              <Link
                to={`/profile/${postOwner.username}`}
                className="font-bold text-base-content hover:underline truncate"
              >
                {postOwner.fullName}
              </Link>
              <span className="text-base-content/60 text-sm truncate">
                <Link to={`/profile/${postOwner.username}`}>
                  @{postOwner.username}
                </Link>
              </span>
              <span className="text-base-content/60 text-sm">·</span>
              <span className="text-base-content/60 text-sm flex-shrink-0">
                {formattedDate}
              </span>
            </div>

            {isMyPost && (
              <button
                onClick={handleDeletePost}
                className="text-base-content/50 hover:text-error transition-colors p-1.5 rounded-full hover:bg-error/10"
                title="Delete post"
              >
                <FaTrash className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Post Text & Image */}
          <div className="flex flex-col gap-3">
            <p className="text-base-content break-words leading-relaxed">
              {post.text}
            </p>
            {post.img && (
              <div className="rounded-2xl border border-base-300 overflow-hidden max-h-96 w-full bg-base-200/50">
                <img
                  src={post.img}
                  className="w-full h-full object-cover"
                  alt="Post media"
                />
              </div>
            )}
          </div>

          {/* Post Action Buttons Bar */}
          <div className="flex justify-between items-center mt-3 pt-1">
            <div className="flex items-center justify-between w-full max-w-md pr-4">
              {/* Comment Action */}
              <div
                className="flex items-center gap-2 group cursor-pointer text-base-content/60 hover:text-info transition-colors"
                onClick={() =>
                  document
                    .getElementById("comments_modal" + post._id)
                    .showModal()
                }
              >
                <div className="p-2 rounded-full group-hover:bg-info/10 transition-colors">
                  <FaRegComment className="w-4 h-4" />
                </div>
                <span className="text-xs font-medium">
                  {post.comments.length}
                </span>
              </div>

              {/* Modal Component */}
              <dialog
                id={`comments_modal${post._id}`}
                className="modal backdrop-blur-sm"
              >
                <div className="modal-box rounded-2xl border border-base-300 bg-base-100 shadow-xl max-w-lg">
                  <h3 className="font-bold text-lg mb-4 text-base-content">
                    COMMENTS
                  </h3>

                  <div className="flex flex-col gap-4 max-h-60 overflow-y-auto pr-1">
                    {post.comments.length === 0 && (
                      <p className="text-sm text-base-content/60 py-4 text-center">
                        No comments yet 🤔 Be the first one 😉
                      </p>
                    )}
                    {post.comments.map((comment) => (
                      <div
                        key={comment._id}
                        className="flex gap-3 items-start p-2 rounded-lg hover:bg-base-200/50 transition-colors"
                      >
                        <div className="avatar">
                          <div className="w-8 h-8 rounded-full overflow-hidden flex-shrink-0">
                            <img
                              src={
                                comment.user.profileImg ||
                                "/avatar-placeholder.png"
                              }
                              alt={comment.user.fullName}
                            />
                          </div>
                        </div>
                        <div className="flex flex-col min-w-0 flex-1">
                          <div className="flex items-center gap-1.5">
                            <span className="font-bold text-sm text-base-content truncate">
                              {comment.user.fullName}
                            </span>
                            <span className="text-base-content/60 text-xs truncate">
                              @{comment.user.username}
                            </span>
                          </div>
                          <p className="text-sm text-base-content/90 mt-0.5 break-words">
                            {comment.text}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <form
                    className="flex gap-2 items-center mt-4 pt-3 border-t border-base-300"
                    onSubmit={handlePostComment}
                  >
                    <textarea
                      className="textarea textarea-bordered w-full text-sm resize-none focus:outline-none focus:border-primary rounded-xl min-h-[2.5rem] py-2"
                      placeholder="Add a comment..."
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      rows={1}
                    />
                    <button className="btn btn-primary rounded-full btn-sm text-primary-content px-5 font-semibold">
                      {isCommenting ? (
                        <span className="loading loading-spinner loading-xs"></span>
                      ) : (
                        "Post"
                      )}
                    </button>
                  </form>
                </div>

                <form method="dialog" className="modal-backdrop">
                  <button className="outline-none">close</button>
                </form>
              </dialog>

              {/* Repost Action */}
              <div className="flex items-center gap-2 group cursor-pointer text-base-content/60 hover:text-success transition-colors">
                <div className="p-2 rounded-full group-hover:bg-success/10 transition-colors">
                  <BiRepost className="w-5 h-5" />
                </div>
                <span className="text-xs font-medium">0</span>
              </div>

              {/* Like Action */}
              <div
                className="flex items-center gap-2 group cursor-pointer"
                onClick={handleLikePost}
              >
                <div
                  className={`p-2 rounded-full group-hover:bg-secondary/10 transition-colors ${
                    isLiked
                      ? "text-secondary"
                      : "text-base-content/60 group-hover:text-secondary"
                  }`}
                >
                  {isLiked ? (
                    <FaHeart className="w-4 h-4 text-secondary" />
                  ) : (
                    <FaRegHeart className="w-4 h-4" />
                  )}
                </div>
                <span
                  className={`text-xs font-medium ${
                    isLiked
                      ? "text-secondary"
                      : "text-base-content/60 group-hover:text-secondary"
                  }`}
                >
                  {post.likes.length}
                </span>
              </div>

              {/* Bookmark Action */}
              <div className="flex items-center group cursor-pointer text-base-content/60 hover:text-primary transition-colors">
                <div className="p-2 rounded-full group-hover:bg-primary/10 transition-colors">
                  <FaRegBookmark className="w-4 h-4" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Post;
