import { useNavigate } from "react-router-dom";
import { HiHeart, HiChatAlt2, HiUserAdd, HiBell } from "react-icons/hi";

function NotificationCard({ notification }) {
  const navigate = useNavigate();
  const sender = notification?.from;
  const username = sender?.username;
  const profileImg = sender?.profileImg;

  // Icon selector based on notification type
  const renderNotificationIcon = () => {
    switch (notification?.type) {
      case "like":
        return <HiHeart className="text-xl text-rose-500" />;
      case "comment":
        return <HiChatAlt2 className="text-xl text-sky-500" />;
      case "follow":
        return <HiUserAdd className="text-xl text-emerald-500" />;
      default:
        return <HiBell className="text-xl text-amber-500" />;
    }
  };

  return (
    <div className="flex items-start space-x-3 p-4 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-black hover:bg-slate-50/50 dark:hover:bg-slate-900/30 transition-colors duration-150">
      {/* Type Icon Indicator */}
      <div className="flex-shrink-0 pt-0.5">{renderNotificationIcon()}</div>

      {/* Main Notification Content */}
      <div className="flex-1 min-w-0 space-y-1">
        {sender && (
          <div className="flex items-center space-x-2">
            {profileImg ? (
              <img
                src={profileImg}
                alt="Profile"
                className="w-8 h-8 rounded-full object-cover border border-slate-200 dark:border-slate-800 flex-shrink-0"
              />
            ) : (
              <div className="w-8 h-8 rounded-full bg-sky-500 text-white flex items-center justify-center font-bold text-xs uppercase flex-shrink-0">
                {username ? username[0] : "U"}
              </div>
            )}

            <p
              onClick={() =>
                username ? navigate(`/profile/${username}`) : null
              }
              className="text-sm font-bold text-slate-900 dark:text-white hover:underline cursor-pointer truncate"
            >
              {username || "Unknown user"}
            </p>
          </div>
        )}

        <p className="text-sm text-slate-700 dark:text-slate-300 break-words">
          {notification?.message || "No message"}
        </p>

        <span className="inline-block px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 rounded">
          {notification?.type || "Unknown"}
        </span>
      </div>
    </div>
  );
}

export default NotificationCard;
