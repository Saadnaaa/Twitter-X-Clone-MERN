import { useNavigate } from "react-router-dom";

function SuggestedUser({ user }) {
  const navigate = useNavigate();

  return (
    <div>
      <h3 onClick={() => navigate(`/profile/${user.username}`)}>
        {user.fullname}
      </h3>

      <p onClick={() => navigate(`/profile/${user.username}`)}>
        @{user.username}
      </p>
    </div>
  );
}

export default SuggestedUser;
