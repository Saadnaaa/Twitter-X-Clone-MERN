import toast from "react-hot-toast";
import { useAuth } from "../hooks/useAuth";
import { useNavigate } from "react-router-dom";

function Home() {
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
    <div>
      <h1>Home Page</h1>

      {user && (
        <h2>
          Welcome {user?.fullname} - {user?.location}
        </h2>
      )}
      <button onClick={handleLogout} disabled={logoutMutation.isPending}>
        {logoutMutation.isPending ? "Logging out..." : "Logout"}
      </button>
    </div>
  );
}

export default Home;
