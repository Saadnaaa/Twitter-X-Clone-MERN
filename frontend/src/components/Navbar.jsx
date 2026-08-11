import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

function Navbar() {
  const navigate = useNavigate();

  const { user } = useAuth();

  return (
    <nav>
      <h2 onClick={() => navigate("/")}>X Clone</h2>

      {user && (
        <div>
          <span>{user.fullname}</span>

          <span>@{user.username}</span>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
