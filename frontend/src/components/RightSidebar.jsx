import { useNavigate } from "react-router-dom";

import { useUsers } from "../hooks/useUsers";

function RightSidebar() {
  const navigate = useNavigate();

  const { suggestedUsersQuery } = useUsers();

  return (
    <aside>
      <h2>Suggested Users</h2>

      {suggestedUsersQuery.isLoading && <p>Loading suggestions...</p>}

      {suggestedUsersQuery.isError && <p>Failed to load suggestions</p>}

      {suggestedUsersQuery.data?.map((suggestedUser) => (
        <div key={suggestedUser._id}>
          {suggestedUser.profileImg && (
            <img src={suggestedUser.profileImg} alt="Profile" width="50" />
          )}

          <h3 onClick={() => navigate(`/profile/${suggestedUser.username}`)}>
            {suggestedUser.fullname}
          </h3>

          <p>@{suggestedUser.username}</p>

          <button
            onClick={() => navigate(`/profile/${suggestedUser.username}`)}
          >
            View Profile
          </button>
        </div>
      ))}
    </aside>
  );
}

export default RightSidebar;
