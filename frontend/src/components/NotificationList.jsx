import NotificationCard from "./NotificationCard";
import { HiOutlineBell } from "react-icons/hi";

function NotificationList({ notificationsQuery }) {
  // Loading State
  if (notificationsQuery.isLoading) {
    return (
      <div className="divide-y divide-slate-200 dark:divide-slate-800">
        {[1, 2, 3, 4].map((n) => (
          <div
            key={n}
            className="p-4 flex items-center space-x-3 animate-pulse"
          >
            <div className="w-6 h-6 bg-slate-200 dark:bg-slate-800 rounded-full"></div>
            <div className="w-9 h-9 bg-slate-200 dark:bg-slate-800 rounded-full"></div>
            <div className="flex-1 space-y-2">
              <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-1/3"></div>
              <div className="h-3 bg-slate-200 dark:bg-slate-800 rounded w-2/3"></div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  // Error State
  if (notificationsQuery.isError) {
    return (
      <div className="p-8 text-center">
        <p className="text-sm font-medium text-red-500 dark:text-red-400">
          Failed to load notifications
        </p>
      </div>
    );
  }

  // Empty State
  if (notificationsQuery.data?.length === 0) {
    return (
      <div className="p-12 text-center flex flex-col items-center justify-center space-y-3">
        <div className="p-4 rounded-full bg-slate-100 dark:bg-slate-900 text-slate-400">
          <HiOutlineBell className="text-3xl" />
        </div>
        <p className="text-base font-bold text-slate-900 dark:text-white">
          No notifications yet
        </p>
        <p className="text-xs text-slate-500 dark:text-slate-400 max-w-xs">
          When people interact with your posts or account, you will see
          notifications here.
        </p>
      </div>
    );
  }

  return (
    <div className="divide-y divide-slate-200 dark:divide-slate-800">
      {notificationsQuery.data?.map((notification) => (
        <NotificationCard key={notification._id} notification={notification} />
      ))}
    </div>
  );
}

export default NotificationList;
