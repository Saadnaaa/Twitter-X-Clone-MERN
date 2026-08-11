import { useNavigate } from "react-router-dom";

function ProfileHeader({ profile, user, followMutation }) {
  const navigate = useNavigate();

  if (!profile) {
    return null;
  }

  const isFollowing = profile.followers?.includes(user?._id);

  const handleFollow = () => {
    followMutation.mutate(profile._id);
  };

  return (
    <div>
      {/* Cover Image */}

      {profile.coverImg && (
        <img src={profile.coverImg} alt="Cover" width="100%" />
      )}

      {/* Profile Image */}

      {profile.profileImg && (
        <img src={profile.profileImg} alt="Profile" width="100" />
      )}

      <h1>{profile.fullname}</h1>

      <p>@{profile.username}</p>

      {profile.bio && <p>{profile.bio}</p>}

      {profile.location && <p>Location: {profile.location}</p>}

      {profile.link && (
        <p>
          <a href={profile.link} target="_blank" rel="noreferrer">
            {profile.link}
          </a>
        </p>
      )}

      <p>Followers: {profile.followers?.length || 0}</p>

      <p>Following: {profile.followings?.length || 0}</p>

      {/* Edit Profile */}

      {user?._id === profile._id && (
        <button onClick={() => navigate("/edit-profile")}>Edit Profile</button>
      )}

      {/* Follow */}

      {user?._id !== profile._id && (
        <button onClick={handleFollow} disabled={followMutation.isPending}>
          {followMutation.isPending
            ? "Loading..."
            : isFollowing
              ? "Following"
              : "Follow"}
        </button>
      )}
    </div>
  );
}

export default ProfileHeader;
