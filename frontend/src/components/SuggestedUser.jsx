import { useNavigate } from "react-router-dom";

function SuggestedUser({ user }) {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/profile/${user.username}`)}
      className="flex items-center justify-between p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800/60 transition-colors duration-150 cursor-pointer group"
    >
      <div className="flex items-center space-x-3 min-w-0">
        {user.profileImg ? (
          <img
            src={user.profileImg}
            alt={user.fullname || user.username}
            className="w-10 h-10 rounded-full object-cover flex-shrink-0 border border-slate-200 dark:border-slate-700"
          />
        ) : (
          <div className="w-10 h-10 rounded-full bg-sky-500 text-white flex items-center justify-center font-bold text-sm uppercase flex-shrink-0">
            {user.username ? user.username[0] : "U"}
          </div>
        )}
        <div className="flex flex-col min-w-0">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white truncate group-hover:underline">
            {user.fullname}
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
            {user.username}
          </p>
        </div>
      </div>
    </div>
  );
}

export default SuggestedUser;
