import { useNavigate } from "react-router-dom";

import { useAuth } from "../hooks/useAuth";
import { useUsers } from "../hooks/useUsers";

import EditProfileForm from "../components/EditProfileForm";

function EditProfile() {
  const navigate = useNavigate();

  const { user } = useAuth();

  const { updateProfileMutation } = useUsers();

  if (!user) {
    return <p>Loading...</p>;
  }

  return (
    <div>
      <button onClick={() => navigate(-1)}>Back</button>

      <EditProfileForm
        user={user}
        updateProfileMutation={updateProfileMutation}
      />
    </div>
  );
}

export default EditProfile;
