import { useNavigate } from "react-router-dom";

function NotificationCard({ notification }) {
  const navigate = useNavigate();
  const sender = notification?.from;
  const username = sender?.username;
  const profileImg = sender?.profileImg;

  return (
    <div>
      {sender && (
        <div>
          {profileImg && <img src={profileImg} alt="Profile" width="50" />}

          <p
            onClick={() => (username ? navigate(`/profile/${username}`) : null)}
          >
            {username ? `@${username}` : "Unknown user"}
          </p>
        </div>
      )}

      <p>{notification?.message || "No message"}</p>

      <p>Type: {notification?.type || "Unknown"}</p>
    </div>
  );
}

export default NotificationCard;
