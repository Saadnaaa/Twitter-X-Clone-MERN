import { useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import {
  HiOutlinePhotograph,
  HiOutlineUser,
  HiOutlineMail,
  HiOutlineAnnotation,
  HiOutlineLocationMarker,
  HiOutlineLink,
  HiOutlineLockClosed,
} from "react-icons/hi";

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
    reader.onloadend = () => setProfileImg(reader.result);
    reader.readAsDataURL(file);
  };

  // Cover Image
  const handleCoverImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => setCoverImg(reader.result);
    reader.readAsDataURL(file);
  };

  // Update Profile
  const handleSubmit = (e) => {
    e.preventDefault();
    updateProfileMutation.mutate(
      { fullname, username, email, bio, location, link, currentPassword, newPassword, profileImg, coverImg },
      {
        onSuccess: () => {
          toast.success("Profile updated successfully");
          navigate("/");
        },
        onError: (error) => {
          toast.error(error.response?.data?.message || "Failed to update profile");
        },
      }
    );
  };

  // Shared input classes
  const inputCls =
    "w-full bg-transparent border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2.5 text-sm text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent transition";

  const labelCls =
    "block text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-1.5";

  const fieldWrap = "space-y-1";

  return (
    <form onSubmit={handleSubmit} className="space-y-6">

      {/* ── Image Pickers ── */}
      <div className="space-y-4">

        {/* Cover Image */}
        <div className={fieldWrap}>
          <label className={labelCls}>Cover Image</label>
          <label className="group relative block w-full h-32 sm:h-40 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 cursor-pointer hover:border-sky-500 transition">
            {coverImg ? (
              <img src={coverImg} alt="Cover preview" className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full bg-gradient-to-r from-sky-400 via-sky-500 to-indigo-500 opacity-90" />
            )}
            {/* Overlay */}
            <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition">
              <HiOutlinePhotograph className="text-white text-2xl mb-1" />
              <span className="text-white text-xs font-semibold">Change cover</span>
            </div>
            <input
              id="cover-img-input"
              type="file"
              accept="image/*"
              onChange={handleCoverImage}
              className="sr-only"
            />
          </label>
        </div>

        {/* Profile Image */}
        <div className={fieldWrap}>
          <label className={labelCls}>Profile Photo</label>
          <label className="group relative inline-block cursor-pointer">
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden border-2 border-slate-200 dark:border-slate-700 hover:border-sky-500 transition">
              {profileImg ? (
                <img src={profileImg} alt="Profile preview" className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full bg-sky-500 flex items-center justify-center text-white font-bold text-2xl uppercase">
                  {user?.username?.[0] || "U"}
                </div>
              )}
            </div>
            {/* Overlay */}
            <div className="absolute inset-0 rounded-full bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
              <HiOutlinePhotograph className="text-white text-xl" />
            </div>
            <input
              id="profile-img-input"
              type="file"
              accept="image/*"
              onChange={handleProfileImage}
              className="sr-only"
            />
          </label>
        </div>
      </div>

      {/* ── Divider ── */}
      <div className="border-t border-slate-100 dark:border-slate-800" />

      {/* ── Profile Info Fields ── */}
      <div className="space-y-4">
        <p className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">
          Profile Info
        </p>

        {/* Full Name */}
        <div className={fieldWrap}>
          <label htmlFor="fullname" className={labelCls}>Full Name</label>
          <div className="relative">
            <HiOutlineUser className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500 text-base" />
            <input
              id="fullname"
              type="text"
              value={fullname}
              onChange={(e) => setFullname(e.target.value)}
              placeholder="Your full name"
              className={`${inputCls} pl-9`}
            />
          </div>
        </div>

        {/* Username */}
        <div className={fieldWrap}>
          <label htmlFor="username" className={labelCls}>Username</label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500 text-sm select-none">@</span>
            <input
              id="username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="username"
              className={`${inputCls} pl-8`}
            />
          </div>
        </div>

        {/* Email */}
        <div className={fieldWrap}>
          <label htmlFor="email" className={labelCls}>Email</label>
          <div className="relative">
            <HiOutlineMail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500 text-base" />
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className={`${inputCls} pl-9`}
            />
          </div>
        </div>

        {/* Bio */}
        <div className={fieldWrap}>
          <label htmlFor="bio" className={labelCls}>Bio</label>
          <div className="relative">
            <HiOutlineAnnotation className="absolute left-3 top-3 text-slate-400 dark:text-slate-500 text-base" />
            <textarea
              id="bio"
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              rows={3}
              placeholder="Tell the world about yourself…"
              className={`${inputCls} pl-9 resize-none`}
            />
          </div>
        </div>

        {/* Location & Link — side by side on sm+ */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className={fieldWrap}>
            <label htmlFor="location" className={labelCls}>Location</label>
            <div className="relative">
              <HiOutlineLocationMarker className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500 text-base" />
              <input
                id="location"
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="City, Country"
                className={`${inputCls} pl-9`}
              />
            </div>
          </div>

          <div className={fieldWrap}>
            <label htmlFor="link" className={labelCls}>Website</label>
            <div className="relative">
              <HiOutlineLink className="absolute left-3 top-1/2 -translate-y-1/2 text-sky-500 text-base" />
              <input
                id="link"
                type="text"
                value={link}
                onChange={(e) => setLink(e.target.value)}
                placeholder="https://yoursite.com"
                className={`${inputCls} pl-9`}
              />
            </div>
          </div>
        </div>
      </div>

      {/* ── Divider ── */}
      <div className="border-t border-slate-100 dark:border-slate-800" />

      {/* ── Password Section ── */}
      <div className="space-y-4">
        <p className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">
          Change Password
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className={fieldWrap}>
            <label htmlFor="current-password" className={labelCls}>Current Password</label>
            <div className="relative">
              <HiOutlineLockClosed className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500 text-base" />
              <input
                id="current-password"
                type="password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                placeholder="Current password"
                className={`${inputCls} pl-9`}
              />
            </div>
          </div>

          <div className={fieldWrap}>
            <label htmlFor="new-password" className={labelCls}>New Password</label>
            <div className="relative">
              <HiOutlineLockClosed className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500 text-base" />
              <input
                id="new-password"
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="New password"
                className={`${inputCls} pl-9`}
              />
            </div>
          </div>
        </div>
      </div>

      {/* ── Action Buttons ── */}
      <div className="flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-end gap-3 pt-2">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="px-5 py-2 rounded-full border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-sm font-semibold hover:bg-slate-100 dark:hover:bg-slate-900 transition-all active:scale-95"
        >
          Cancel
        </button>

        <button
          type="submit"
          disabled={updateProfileMutation.isPending}
          className="px-6 py-2 rounded-full bg-slate-900 dark:bg-white text-white dark:text-black text-sm font-bold hover:bg-slate-800 dark:hover:bg-slate-200 disabled:opacity-50 transition-all active:scale-95"
        >
          {updateProfileMutation.isPending ? "Saving…" : "Save Changes"}
        </button>
      </div>
    </form>
  );
}

export default EditProfileForm;
