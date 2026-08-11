import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import { useAuth } from "../hooks/useAuth";
import { TwitterBirdIcon } from "./svgs/TwitterBirdIcon";

function Sidebar() {
  const navigate = useNavigate();

  const { user, logoutMutation } = useAuth();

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

  return (
    <aside>
      <div>
        <TwitterBirdIcon />
      </div>
      <h2>X/Twitter</h2>

      <button onClick={() => navigate("/")}>Home</button>

      <button onClick={() => navigate("/notifications")}>Notifications</button>

      {user && (
        <>
          <button onClick={() => navigate(`/profile/${user.username}`)}>
            Profile
          </button>

          <button onClick={() => navigate("/edit-profile")}>
            Edit Profile
          </button>
        </>
      )}

      <button onClick={handleLogout} disabled={logoutMutation.isPending}>
        {logoutMutation.isPending ? "Logging out..." : "Logout"}
      </button>
    </aside>
  );
}

export default Sidebar;
