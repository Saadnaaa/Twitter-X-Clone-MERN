import { useNavigate } from "react-router-dom";
import { useUsers } from "../hooks/useUsers";
import SuggestedUser from "./SuggestedUser";

function RightSidebar() {
  const navigate = useNavigate();
  const { suggestedUsersQuery } = useUsers();

  return (
    <aside className="hidden lg:block w-80 xl:w-96 p-4 sticky top-0 h-screen overflow-y-auto space-y-4 select-none">
      {/* Suggested Users Box */}
      <div className="bg-slate-50 dark:bg-slate-900/60 rounded-2xl border border-slate-100 dark:border-slate-800/80 p-4 space-y-4">
        <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white px-1">
          Who to follow
        </h2>

        {/* Loading State */}
        {suggestedUsersQuery.isLoading && (
          <div className="space-y-3 py-2">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="flex items-center space-x-3 animate-pulse"
              >
                <div className="w-10 h-10 bg-slate-200 dark:bg-slate-800 rounded-full"></div>
                <div className="flex-1 space-y-1.5">
                  <div className="h-3.5 bg-slate-200 dark:bg-slate-800 rounded w-3/4"></div>
                  <div className="h-3 bg-slate-200 dark:bg-slate-800 rounded w-1/2"></div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Error State */}
        {suggestedUsersQuery.isError && (
          <p className="text-sm text-red-500 dark:text-red-400 py-2 px-1">
            Failed to load suggestions
          </p>
        )}

        {/* Suggested Users List */}
        <div className="space-y-3">
          {suggestedUsersQuery.data?.map((suggestedUser) => (
            <div
              key={suggestedUser._id}
              className="flex items-center justify-between p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800/60 transition-colors duration-150 group"
            >
              <div
                onClick={() => navigate(`/profile/${suggestedUser.username}`)}
                className="flex items-center space-x-3 cursor-pointer min-w-0 flex-1"
              >
                {suggestedUser.profileImg ? (
                  <img
                    src={suggestedUser.profileImg}
                    alt={suggestedUser.fullname}
                    className="w-10 h-10 rounded-full object-cover flex-shrink-0 border border-slate-200 dark:border-slate-700"
                  />
                ) : (
                  <div className="w-10 h-10 rounded-full bg-sky-500 text-white flex items-center justify-center font-bold text-sm uppercase flex-shrink-0">
                    {suggestedUser.username ? suggestedUser.username[0] : "U"}
                  </div>
                )}

                <div className="flex flex-col min-w-0">
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white truncate group-hover:underline">
                    {suggestedUser.fullname}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                    {suggestedUser.username}
                  </p>
                </div>
              </div>

              <button
                onClick={() => navigate(`/profile/${suggestedUser.username}`)}
                className="ml-2 px-4 py-1.5 bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-200 text-white dark:text-black font-semibold text-xs rounded-full transition-transform active:scale-95 flex-shrink-0"
              >
                View Profile
              </button>
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
}

export default RightSidebar;
