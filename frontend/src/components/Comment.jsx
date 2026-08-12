import React from "react";

function Comment({ comment }) {
  return (
    <div className="flex space-x-2.5 p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-100 dark:border-slate-800/80">
      {/* Avatar / Initial Badge */}
      <div className="flex-shrink-0">
        {comment.user?.profileImg ? (
          <img
            src={comment.user.profileImg}
            alt={comment.user?.username || "User"}
            className="w-7 h-7 rounded-full object-cover border border-slate-200 dark:border-slate-700"
          />
        ) : (
          <div className="w-7 h-7 rounded-full bg-slate-300 dark:bg-slate-700 text-slate-800 dark:text-slate-200 flex items-center justify-center font-bold text-xs uppercase">
            {comment.user?.username ? comment.user.username[0] : "U"}
          </div>
        )}
      </div>

      {/* Body */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center space-x-1.5">
          <strong className="text-xs font-bold text-slate-900 dark:text-white truncate">
            {comment.user?.username || "anonymous"}
          </strong>
        </div>
        <p className="text-xs text-slate-700 dark:text-slate-300 mt-0.5 whitespace-pre-line break-words">
          {comment.text}
        </p>
      </div>
    </div>
  );
}

export default Comment;
