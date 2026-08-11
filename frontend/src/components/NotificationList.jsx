import NotificationCard from "./NotificationCard";

function NotificationList({ notificationsQuery }) {
  if (notificationsQuery.isLoading) {
    return <p>Loading notifications...</p>;
  }

  if (notificationsQuery.isError) {
    return <p>Failed to load notifications</p>;
  }

  if (notificationsQuery.data?.length === 0) {
    return <p>No notifications</p>;
  }

  return (
    <div>
      {notificationsQuery.data?.map((notification) => (
        <NotificationCard key={notification._id} notification={notification} />
      ))}
    </div>
  );
}

export default NotificationList;
