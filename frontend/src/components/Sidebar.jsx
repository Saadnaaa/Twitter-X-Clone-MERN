import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import toast from "react-hot-toast";
import {
  HiHome,
  HiOutlineHome,
  HiBell,
  HiOutlineBell,
  HiUser,
  HiOutlineUser,
  HiPencilAlt,
  HiOutlinePencilAlt,
  HiOutlineLogout,
  HiOutlineColorSwatch,
} from "react-icons/hi";

import { useAuth } from "../hooks/useAuth";
import { useNotifications } from "../hooks/useNotifications";
import { useTheme } from "../hooks/useTheme";
import { TwitterBirdIcon } from "./svgs/TwitterBirdIcon";

// ── Theme config ─────────────────────────────────────────────────────
const THEMES = [
  {
    key: "light",
    label: "Light",
    bg: "bg-white",
    border: "border-slate-300",
    dot: "bg-white border-2 border-slate-300",
  },
  {
    key: "dim",
    label: "Dim",
    bg: "bg-[#15202b]",
    border: "border-[#38444d]",
    dot: "bg-[#15202b] border-2 border-[#38444d]",
  },
  {
    key: "dark",
    label: "Dark",
    bg: "bg-black",
    border: "border-slate-700",
    dot: "bg-black border-2 border-slate-600",
  },
];

function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logoutMutation } = useAuth();
  const { notificationsQuery } = useNotifications();
  const { theme, setTheme } = useTheme();
  const [showThemePicker, setShowThemePicker] = useState(false);

  const totalNotifications = notificationsQuery.data?.length ?? 0;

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

  const isActive = (path) => location.pathname === path;

  return (
    <>
      {/* Desktop & Tablet Sidebar */}
      <aside className="sticky top-0 h-screen hidden sm:flex flex-col justify-between w-16 xl:w-64 px-2 xl:px-4 py-4 border-r border-slate-200 dark:border-slate-800 select-none bg-white dark:bg-black transition-colors duration-200">
        <div className="flex flex-col space-y-2">
          {/* Logo */}
          <div
            onClick={() => navigate("/")}
            className="flex items-center space-x-3 p-3 w-fit rounded-full hover:bg-slate-100 dark:hover:bg-slate-900 cursor-pointer transition-colors duration-200"
          >
            <TwitterBirdIcon size={28} className="text-sky-500 flex-shrink-0" />
            <span className="hidden xl:inline text-xl font-bold tracking-tight text-slate-900 dark:text-white">
              X/Twitter
            </span>
          </div>

          {/* Nav Links */}
          <nav className="flex flex-col space-y-1 mt-2">
            <button
              onClick={() => navigate("/")}
              className={`flex items-center space-x-4 p-3 rounded-full w-full xl:w-fit hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors duration-200 text-left ${
                isActive("/")
                  ? "font-bold text-slate-900 dark:text-white"
                  : "text-slate-700 dark:text-slate-300"
              }`}
            >
              {isActive("/") ? (
                <HiHome className="text-2xl text-slate-900 dark:text-white flex-shrink-0" />
              ) : (
                <HiOutlineHome className="text-2xl text-slate-700 dark:text-slate-300 flex-shrink-0" />
              )}
              <span className="hidden xl:inline text-lg">Home</span>
            </button>

            <button
              onClick={() => navigate("/notifications")}
              className={`relative flex items-center space-x-4 p-3 rounded-full w-full xl:w-fit hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors duration-200 text-left ${
                isActive("/notifications")
                  ? "font-bold text-slate-900 dark:text-white"
                  : "text-slate-700 dark:text-slate-300"
              }`}
            >
              <span className="relative flex-shrink-0">
                {isActive("/notifications") ? (
                  <HiBell className="text-2xl text-slate-900 dark:text-white" />
                ) : (
                  <HiOutlineBell className="text-2xl text-slate-700 dark:text-slate-300" />
                )}

                {totalNotifications > 0 && (
                  <span className="absolute -top-1.5 -right-2 min-w-5 h-5 px-1 rounded-full bg-red-500 text-[10px] font-bold text-white flex items-center justify-center border-2 border-white dark:border-black">
                    {totalNotifications > 99 ? "99+" : totalNotifications}
                  </span>
                )}
              </span>
              <span className="hidden xl:inline text-lg">Notifications</span>
            </button>

            {user && (
              <>
                <button
                  onClick={() => navigate(`/profile/${user.username}`)}
                  className={`flex items-center space-x-4 p-3 rounded-full w-full xl:w-fit hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors duration-200 text-left ${
                    isActive(`/profile/${user.username}`)
                      ? "font-bold text-slate-900 dark:text-white"
                      : "text-slate-700 dark:text-slate-300"
                  }`}
                >
                  {isActive(`/profile/${user.username}`) ? (
                    <HiUser className="text-2xl text-slate-900 dark:text-white flex-shrink-0" />
                  ) : (
                    <HiOutlineUser className="text-2xl text-slate-700 dark:text-slate-300 flex-shrink-0" />
                  )}
                  <span className="hidden xl:inline text-lg">Profile</span>
                </button>

                <button
                  onClick={() => navigate("/edit-profile")}
                  className={`flex items-center space-x-4 p-3 rounded-full w-full xl:w-fit hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors duration-200 text-left ${
                    isActive("/edit-profile")
                      ? "font-bold text-slate-900 dark:text-white"
                      : "text-slate-700 dark:text-slate-300"
                  }`}
                >
                  {isActive("/edit-profile") ? (
                    <HiPencilAlt className="text-2xl text-slate-900 dark:text-white flex-shrink-0" />
                  ) : (
                    <HiOutlinePencilAlt className="text-2xl text-slate-700 dark:text-slate-300 flex-shrink-0" />
                  )}
                  <span className="hidden xl:inline text-lg">Edit Profile</span>
                </button>
              </>
            )}
          </nav>
        </div>

        {/* Bottom Section */}
        <div className="flex flex-col space-y-3">
          {/* ── Theme Switcher ── */}
          <div className="relative">
            {/* Toggle button */}
            <button
              onClick={() => setShowThemePicker((p) => !p)}
              className="flex items-center space-x-3 w-full p-3 rounded-full hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors duration-200 text-slate-700 dark:text-slate-300"
              title="Change theme"
            >
              <HiOutlineColorSwatch className="text-2xl flex-shrink-0" />
              <span className="hidden xl:inline text-base font-medium">
                Display
              </span>
            </button>

            {/* Picker panel — slides up above the button */}
            {showThemePicker && (
              <div className="absolute bottom-full mb-2 left-0 right-0 xl:right-auto xl:min-w-[220px] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-xl p-3 z-50">
                <p className="hidden xl:block text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-2 px-1">
                  Theme
                </p>
                <div className="flex xl:flex-col gap-2">
                  {THEMES.map((t) => (
                    <button
                      key={t.key}
                      onClick={() => {
                        setTheme(t.key);
                        setShowThemePicker(false);
                      }}
                      className={`flex items-center gap-3 w-full rounded-xl px-3 py-2 transition-colors hover:bg-slate-50 dark:hover:bg-slate-800 ${
                        theme === t.key ? "ring-2 ring-sky-500" : ""
                      }`}
                    >
                      {/* Color swatch */}
                      <span
                        className={`w-6 h-6 rounded-full flex-shrink-0 ${t.dot}`}
                      />
                      {/* Label — hidden on icon-only sidebar, visible on xl */}
                      <span className="hidden xl:inline text-sm font-semibold text-slate-700 dark:text-slate-200">
                        {t.label}
                      </span>
                      {/* Active indicator dot */}
                      {theme === t.key && (
                        <span className="xl:ml-auto w-2 h-2 rounded-full bg-sky-500 flex-shrink-0" />
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* User Card */}
          {user && (
            <div className="hidden xl:flex items-center space-x-3 p-3 rounded-full bg-slate-50 dark:bg-slate-900/50 border border-slate-100 dark:border-slate-800">
              {user.profileImg ? (
                <img
                  src={user.profileImg}
                  alt={user.fullname || user.username}
                  className="w-10 h-10 rounded-full object-cover border border-slate-200 dark:border-slate-700 flex-shrink-0"
                />
              ) : (
                <div className="w-10 h-10 rounded-full bg-sky-500 text-white flex items-center justify-center font-bold text-lg flex-shrink-0 uppercase">
                  {user.username ? user.username[0] : "U"}
                </div>
              )}
              <div className="flex flex-col min-w-0 flex-1">
                <span className="text-sm font-semibold text-slate-900 dark:text-white truncate">
                  {user.fullName || user.fullname || user.username}
                </span>
                <span className="text-xs text-slate-500 dark:text-slate-400 truncate">
                  {user.username}
                </span>
              </div>
            </div>
          )}

          {/* Logout */}
          <button
            onClick={handleLogout}
            disabled={logoutMutation.isPending}
            className="flex items-center justify-center xl:justify-start space-x-3 w-full p-3 rounded-full text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors duration-200 disabled:opacity-50 font-medium"
          >
            <HiOutlineLogout className="text-2xl flex-shrink-0" />
            <span className="hidden xl:inline">
              {logoutMutation.isPending ? "Logging out..." : "Logout"}
            </span>
          </button>
        </div>
      </aside>

      {/* Mobile Bottom Navigation Bar */}
      <nav className="sm:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/90 dark:bg-black/90 backdrop-blur-md border-t border-slate-200 dark:border-slate-800 px-4 py-2 flex items-center justify-around">
        <button
          onClick={() => navigate("/")}
          className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-900"
        >
          {isActive("/") ? (
            <HiHome className="text-2xl text-slate-900 dark:text-white" />
          ) : (
            <HiOutlineHome className="text-2xl text-slate-600 dark:text-slate-400" />
          )}
        </button>

        <button
          onClick={() => navigate("/notifications")}
          className="relative p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-900"
        >
          <span className="relative">
            {isActive("/notifications") ? (
              <HiBell className="text-2xl text-slate-900 dark:text-white" />
            ) : (
              <HiOutlineBell className="text-2xl text-slate-600 dark:text-slate-400" />
            )}

            {totalNotifications > 0 && (
              <span className="absolute -top-1.5 -right-2 min-w-5 h-5 px-1 rounded-full bg-red-500 text-[10px] font-bold text-white flex items-center justify-center border-2 border-white dark:border-black">
                {totalNotifications > 99 ? "99+" : totalNotifications}
              </span>
            )}
          </span>
        </button>

        {user && (
          <>
            <button
              onClick={() => navigate(`/profile/${user.username}`)}
              className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-900"
            >
              {isActive(`/profile/${user.username}`) ? (
                <HiUser className="text-2xl text-slate-900 dark:text-white" />
              ) : (
                <HiOutlineUser className="text-2xl text-slate-600 dark:text-slate-400" />
              )}
            </button>

            <button
              onClick={() => navigate("/edit-profile")}
              className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-900"
            >
              {isActive("/edit-profile") ? (
                <HiPencilAlt className="text-2xl text-slate-900 dark:text-white" />
              ) : (
                <HiOutlinePencilAlt className="text-2xl text-slate-600 dark:text-slate-400" />
              )}
            </button>
          </>
        )}

        {/* Mobile theme toggle — cycles through themes */}
        <button
          onClick={() => {
            const order = ["light", "dim", "dark"];
            const next = order[(order.indexOf(theme) + 1) % order.length];
            setTheme(next);
          }}
          className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-900 text-slate-600 dark:text-slate-400"
          title="Cycle theme"
        >
          <HiOutlineColorSwatch className="text-2xl" />
        </button>

        <button
          onClick={handleLogout}
          disabled={logoutMutation.isPending}
          className="p-2 rounded-full text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 disabled:opacity-50"
        >
          <HiOutlineLogout className="text-2xl" />
        </button>
      </nav>
    </>
  );
}

export default Sidebar;
