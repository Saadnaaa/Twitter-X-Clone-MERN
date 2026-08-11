import { useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

function EditProfileForm({ user, updateProfileMutation }) {
  const navigate = useNavigate();

  const [fullname, setFullname] = useState(user?.fullname || "");
  const [username, setUsername] = useState(user?.username || "");
  const [email, setEmail] = useState(user?.email || "");
  const [bio, setBio] = useState(user?.bio || "");
  const [location, setLocation] = useState(user?.location || "");
  const [link, setLink] = useState(user?.link || "");

  const [currentPassword, setCurrentPassword] = useState("");

  const [newPassword, setNewPassword] = useState("");

  const [profileImg, setProfileImg] = useState(user?.profileImg || "");

  const [coverImg, setCoverImg] = useState(user?.coverImg || "");

  // Profile Image
  const handleProfileImage = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onloadend = () => {
      setProfileImg(reader.result);
    };

    reader.readAsDataURL(file);
  };

  // Cover Image
  const handleCoverImage = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onloadend = () => {
      setCoverImg(reader.result);
    };

    reader.readAsDataURL(file);
  };

  // Update Profile
  const handleSubmit = (e) => {
    e.preventDefault();

    updateProfileMutation.mutate(
      {
        fullname,
        username,
        email,
        bio,
        location,
        link,
        currentPassword,
        newPassword,
        profileImg,
        coverImg,
      },
      {
        onSuccess: () => {
          toast.success("Profile updated successfully");

          navigate("/");
        },

        onError: (error) => {
          toast.error(
            error.response?.data?.message || "Failed to update profile",
          );
        },
      },
    );
  };

  return (
    <div>
      <h1>Edit Profile</h1>

      <form onSubmit={handleSubmit}>
        {/* Cover Image */}

        <div>
          <h3>Cover Image</h3>

          {coverImg && <img src={coverImg} alt="Cover preview" width="400" />}

          <input type="file" accept="image/*" onChange={handleCoverImage} />
        </div>

        {/* Profile Image */}

        <div>
          <h3>Profile Image</h3>

          {profileImg && (
            <img src={profileImg} alt="Profile preview" width="100" />
          )}

          <input type="file" accept="image/*" onChange={handleProfileImage} />
        </div>

        {/* Fullname */}

        <div>
          <label>Full Name</label>

          <input
            type="text"
            value={fullname}
            onChange={(e) => setFullname(e.target.value)}
          />
        </div>

        {/* Username */}

        <div>
          <label>Username</label>

          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>

        {/* Email */}

        <div>
          <label>Email</label>

          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        {/* Bio */}

        <div>
          <label>Bio</label>

          <textarea value={bio} onChange={(e) => setBio(e.target.value)} />
        </div>

        {/* Location */}

        <div>
          <label>Location</label>

          <input
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />
        </div>

        {/* Link */}

        <div>
          <label>Link</label>

          <input
            type="text"
            value={link}
            onChange={(e) => setLink(e.target.value)}
          />
        </div>

        <hr />

        {/* Password */}

        <h2>Change Password</h2>

        <div>
          <label>Current Password</label>

          <input
            type="password"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
          />
        </div>

        <div>
          <label>New Password</label>

          <input
            type="password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
          />
        </div>

        <button type="submit" disabled={updateProfileMutation.isPending}>
          {updateProfileMutation.isPending ? "Saving..." : "Save Changes"}
        </button>
      </form>

      <button onClick={() => navigate(-1)}>Cancel</button>
    </div>
  );
}

export default EditProfileForm;
