import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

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
    <div>
      <button onClick={() => navigate("/")}>Back Home</button>

      <h1>Notifications</h1>

      <NotificationList notificationsQuery={notificationsQuery} />

      {notificationsQuery.data?.length > 0 && (
        <button
          onClick={handleDeleteNotifications}
          disabled={deleteNotificationsMutation.isPending}
        >
          {deleteNotificationsMutation.isPending
            ? "Deleting..."
            : "Delete Notifications"}
        </button>
      )}
    </div>
  );
}

export default Notifications;
