import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { TwitterBirdIcon } from "./svgs/TwitterBirdIcon";

function Navbar() {
  const navigate = useNavigate();
  const { user } = useAuth();

  return (
    <nav className="sm:hidden sticky top-0 z-40 flex items-center justify-between px-4 py-3 bg-white/80 dark:bg-black/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 select-none">
      {/* Brand Icon & Name */}
      <div
        onClick={() => navigate("/")}
        className="flex items-center space-x-2 cursor-pointer active:scale-95 transition-transform"
      >
        <TwitterBirdIcon size={24} className="text-sky-500" />
        <h2 className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">
          X Clone
        </h2>
      </div>

      {/* User Info Bar */}
      {user && (
        <div
          onClick={() => navigate(`/profile/${user.username}`)}
          className="flex items-center space-x-2.5 cursor-pointer p-1 rounded-full hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors"
        >
          {user.profileImg ? (
            <img
              src={user.profileImg}
              alt={user.fullname || user.username}
              className="w-8 h-8 rounded-full object-cover border border-slate-200 dark:border-slate-800"
            />
          ) : (
            <div className="w-8 h-8 rounded-full bg-sky-500 text-white flex items-center justify-center text-xs font-bold uppercase">
              {user.username ? user.username[0] : "U"}
            </div>
          )}
          <div className="flex flex-col text-left">
            <span className="text-xs font-bold text-slate-900 dark:text-white leading-tight truncate max-w-[100px]">
              {user.fullname}
            </span>
            <span className="text-[11px] text-slate-500 dark:text-slate-400 leading-tight truncate max-w-[100px]">
              {user.username}
            </span>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
