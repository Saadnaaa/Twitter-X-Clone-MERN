import { useState, useRef } from "react";
import toast from "react-hot-toast";
import { HiOutlinePhotograph, HiX } from "react-icons/hi";
import { useAuth } from "../hooks/useAuth";

function TweetComposer({ createTweetMutation }) {
  const [text, setText] = useState("");
  const [img, setImg] = useState("");
  const fileInputRef = useRef(null);
  const { user } = useAuth();

  // Image
  const handleImage = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onloadend = () => {
      setImg(reader.result);
    };

    reader.readAsDataURL(file);
  };

  // Create Tweet
  const handleCreateTweet = (e) => {
    e.preventDefault();

    if (!text && !img) {
      toast.error("Tweet must contain text or image");
      return;
    }

    createTweetMutation.mutate(
      {
        text,
        img,
      },
      {
        onSuccess: () => {
          toast.success("Tweet created successfully");

          setText("");
          setImg("");
          if (fileInputRef.current) fileInputRef.current.value = "";
        },

        onError: (error) => {
          toast.error(
            error.response?.data?.message || "Failed to create tweet",
          );
        },
      },
    );
  };

  const textPercentage = Math.min((text.length / 280) * 100, 100);

  return (
    <div className="p-4 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-black">
      <div className="flex space-x-3">
        {/* User Avatar */}
        <div className="flex-shrink-0">
          {user?.profileImg ? (
            <img
              src={user.profileImg}
              alt={user.fullname || user.username}
              className="w-10 h-10 rounded-full object-cover border border-slate-200 dark:border-slate-800"
            />
          ) : (
            <div className="w-10 h-10 rounded-full bg-sky-500 text-white flex items-center justify-center font-bold text-sm uppercase">
              {user?.username ? user.username[0] : "U"}
            </div>
          )}
        </div>

        {/* Form Container */}
        <form onSubmit={handleCreateTweet} className="flex-1 min-w-0">
          <textarea
            placeholder="What's happening?"
            value={text}
            onChange={(e) => setText(e.target.value)}
            maxLength={280}
            rows={3}
            className="w-full bg-transparent resize-none border-none focus:ring-0 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 text-base sm:text-lg focus:outline-none"
          />

          {/* Image Preview Overlay */}
          {img && (
            <div className="relative my-3 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 max-h-80 group">
              <img
                src={img}
                alt="Tweet preview"
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => {
                  setImg("");
                  if (fileInputRef.current) fileInputRef.current.value = "";
                }}
                className="absolute top-3 left-3 p-1.5 rounded-full bg-black/70 hover:bg-black text-white transition-colors"
              >
                <HiX className="text-lg" />
              </button>
            </div>
          )}

          {/* Controls Bar */}
          <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-800/60 mt-2">
            <div className="flex items-center space-x-2">
              {/* Custom File Upload Trigger */}
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImage}
                className="hidden"
                id="tweet-image-input"
              />
              <label
                htmlFor="tweet-image-input"
                className="p-2 text-sky-500 hover:bg-sky-50 dark:hover:bg-sky-950/40 rounded-full cursor-pointer transition-colors"
                title="Add Image"
              >
                <HiOutlinePhotograph className="text-xl" />
              </label>

              {/* Character Limit Indicator */}
              {text.length > 0 && (
                <div className="flex items-center space-x-2 pl-2">
                  <div className="w-5 h-5 relative flex items-center justify-center">
                    <svg className="w-full h-full transform -rotate-90">
                      <circle
                        cx="10"
                        cy="10"
                        r="8"
                        stroke="currentColor"
                        strokeWidth="2"
                        className="text-slate-200 dark:text-slate-800"
                        fill="none"
                      />
                      <circle
                        cx="10"
                        cy="10"
                        r="8"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeDasharray={50}
                        strokeDashoffset={50 - (50 * textPercentage) / 100}
                        className={
                          text.length > 260 ? "text-red-500" : "text-sky-500"
                        }
                        fill="none"
                      />
                    </svg>
                  </div>
                  <span
                    className={`text-xs ${
                      text.length > 260
                        ? "text-red-500 font-bold"
                        : "text-slate-400"
                    }`}
                  >
                    {280 - text.length}
                  </span>
                </div>
              )}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={createTweetMutation.isPending || (!text.trim() && !img)}
              className="px-5 py-1.5 bg-sky-500 hover:bg-sky-600 disabled:opacity-50 text-white font-bold text-sm rounded-full transition-all active:scale-95 shadow-sm"
            >
              {createTweetMutation.isPending ? "Posting..." : "Post"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default TweetComposer;
