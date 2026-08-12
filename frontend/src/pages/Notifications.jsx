import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { HiArrowLeft, HiOutlineTrash } from "react-icons/hi";

import { useNotifications } from "../hooks/useNotifications";

import NotificationList from "../components/NotificationList";

function Notifications() {
  const navigate = useNavigate();

  const { notificationsQuery, deleteNotificationsMutation } =
    useNotifications();

  const handleDeleteNotifications = () => {
    deleteNotificationsMutation.mutate(undefined, {
      onSuccess: (response) => {
        toast.success(response.message);
      },

      onError: (error) => {
        toast.error(
          error.response?.data?.message || "Failed to delete notifications",
        );
      },
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-black text-slate-900 dark:text-white">
      <div className="max-w-2xl mx-auto border-x border-slate-200 dark:border-slate-800 bg-white dark:bg-black min-h-screen">
        {/* Header Bar */}
        <div className="sticky top-0 z-20 backdrop-blur-md bg-white/80 dark:bg-black/80 border-b border-slate-200 dark:border-slate-800 px-4 py-3 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => navigate("/")}
              className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-900 text-slate-700 dark:text-slate-200 transition-colors"
              title="Back Home"
            >
              <HiArrowLeft className="text-lg" />
            </button>
            <h1 className="text-lg font-bold">Notifications</h1>
          </div>

          {/* Clear Notifications Trigger */}
          {notificationsQuery.data?.length > 0 && (
            <button
              onClick={handleDeleteNotifications}
              disabled={deleteNotificationsMutation.isPending}
              className="flex items-center space-x-1 px-3 py-1.5 text-xs font-bold text-red-600 hover:text-white bg-red-50 hover:bg-red-600 dark:bg-red-950/30 dark:hover:bg-red-600 rounded-full border border-red-200 dark:border-red-900 transition-all disabled:opacity-50"
            >
              <HiOutlineTrash className="text-sm" />
              <span>
                {deleteNotificationsMutation.isPending
                  ? "Deleting..."
                  : "Clear All"}
              </span>
            </button>
          )}
        </div>

        {/* Notifications List */}
        <NotificationList notificationsQuery={notificationsQuery} />
      </div>
    </div>
  );
}

export default Notifications;
