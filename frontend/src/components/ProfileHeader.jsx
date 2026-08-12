import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  HiOutlineLocationMarker,
  HiOutlineLink,
  HiOutlineX,
} from "react-icons/hi";

// ── User Row inside modal ────────────────────────────────────────────
function UserRow({ user }) {
  const navigate = useNavigate();
  return (
    <div
      onClick={() => navigate(`/profile/${user.username}`)}
      className="flex items-center space-x-3 px-4 py-3 hover:bg-slate-50 dark:hover:bg-slate-900/60 cursor-pointer transition-colors"
    >
      {user.profileImg ? (
        <img
          src={user.profileImg}
          alt={user.fullname || user.username}
          className="w-10 h-10 rounded-full object-cover flex-shrink-0 border border-slate-200 dark:border-slate-700"
        />
      ) : (
        <div className="w-10 h-10 rounded-full bg-sky-500 text-white flex items-center justify-center font-bold text-sm uppercase flex-shrink-0">
          {user.username?.[0] || "U"}
        </div>
      )}
      <div className="flex flex-col min-w-0">
        <span className="text-sm font-bold text-slate-900 dark:text-white truncate hover:underline">
          {user.fullname}
        </span>
        <span className="text-xs text-slate-500 dark:text-slate-400 truncate">
          {user.username}
        </span>
      </div>
    </div>
  );
}

// ── Modal ────────────────────────────────────────────────────────────
function UserListModal({ title, query, onClose }) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />

      {/* Panel */}
      <div
        className="relative bg-white dark:bg-black border border-slate-200 dark:border-slate-800 rounded-2xl w-full max-w-sm shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-slate-200 dark:border-slate-800">
          <h2 className="font-bold text-base text-slate-900 dark:text-white">
            {title}
          </h2>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-slate-100 dark:hover:bg-slate-900 text-slate-500 dark:text-slate-400 transition-colors"
          >
            <HiOutlineX className="text-lg" />
          </button>
        </div>

        {/* Body */}
        <div className="max-h-96 overflow-y-auto">
          {query.isLoading && (
            <p className="text-center text-sm text-slate-400 dark:text-slate-500 py-10">
              Loading…
            </p>
          )}
          {query.isError && (
            <p className="text-center text-sm text-red-500 py-10">
              Failed to load
            </p>
          )}
          {query.data?.length === 0 && (
            <p className="text-center text-sm text-slate-400 dark:text-slate-500 py-10">
              Nobody here yet
            </p>
          )}
          {query.data?.map((u) => (
            <UserRow key={u._id} user={u} />
          ))}
        </div>
      </div>
    </div>
  );
}

// ── ProfileHeader ────────────────────────────────────────────────────
function ProfileHeader({
  profile,
  user,
  followMutation,
  followersQuery,
  followingsQuery,
}) {
  const navigate = useNavigate();
  const [modal, setModal] = useState(null); // "followers" | "followings" | null

  if (!profile) return null;

  const isFollowing = profile.followers?.includes(user?._id);

  const handleFollow = () => {
    followMutation.mutate(profile._id);
  };

  return (
    <>
      <div className="border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-black pb-4">
        {/* Cover Image */}
        <div className="h-36 sm:h-48 w-full bg-slate-200 dark:bg-slate-800 relative overflow-hidden">
          {profile.coverImg ? (
            <img
              src={profile.coverImg}
              alt="Cover"
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-r from-sky-400 via-sky-500 to-indigo-500 opacity-90" />
          )}
        </div>

        {/* Avatar & Actions */}
        <div className="px-4 relative">
          <div className="flex justify-between items-end -mt-16 sm:-mt-20 mb-4">
            {/* Avatar */}
            <div className="relative">
              {profile.profileImg ? (
                <img
                  src={profile.profileImg}
                  alt={profile.fullname || profile.username}
                  className="w-24 h-24 sm:w-32 sm:h-32 rounded-full object-cover border-4 border-white dark:border-black bg-white dark:bg-black shadow-md"
                />
              ) : (
                <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-full bg-sky-500 text-white flex items-center justify-center font-bold text-3xl sm:text-4xl uppercase border-4 border-white dark:border-black shadow-md">
                  {profile.username ? profile.username[0] : "U"}
                </div>
              )}
            </div>

            {/* Buttons */}
            <div className="flex items-center space-x-2">
              {user?._id === profile._id && (
                <button
                  onClick={() => navigate("/edit-profile")}
                  className="px-4 py-1.5 border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-900 text-slate-900 dark:text-white font-bold text-sm rounded-full transition-all active:scale-95"
                >
                  Edit Profile
                </button>
              )}

              {user?._id !== profile._id && (
                <button
                  onClick={handleFollow}
                  disabled={followMutation.isPending}
                  className={`px-5 py-1.5 font-bold text-sm rounded-full transition-all active:scale-95 disabled:opacity-50 ${
                    isFollowing
                      ? "border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white hover:bg-red-50 hover:text-red-600 hover:border-red-200 dark:hover:bg-red-950/40 dark:hover:text-red-400 dark:hover:border-red-900"
                      : "bg-slate-900 dark:bg-white text-white dark:text-black hover:bg-slate-800 dark:hover:bg-slate-200"
                  }`}
                >
                  {followMutation.isPending
                    ? "Loading..."
                    : isFollowing
                      ? "Following"
                      : "Follow"}
                </button>
              )}
            </div>
          </div>

          {/* Name & Handle */}
          <div className="space-y-1">
            <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white leading-tight">
              {profile.fullname}
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              {profile.username}
            </p>
          </div>

          {/* Bio */}
          {profile.bio && (
            <p className="mt-3 text-sm text-slate-800 dark:text-slate-200 whitespace-pre-line leading-normal">
              {profile.bio}
            </p>
          )}

          {/* Location & Link */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mt-3 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            {profile.location && (
              <div className="flex items-center space-x-1">
                <HiOutlineLocationMarker className="text-base flex-shrink-0" />
                <span>{profile.location}</span>
              </div>
            )}

            {profile.link && (
              <div className="flex items-center space-x-1">
                <HiOutlineLink className="text-base flex-shrink-0 text-sky-500" />
                <a
                  href={profile.link}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sky-500 hover:underline truncate max-w-[200px] sm:max-w-xs"
                >
                  {profile.link}
                </a>
              </div>
            )}
          </div>

          {/* Followers & Following counts — clickable */}
          <div className="flex items-center space-x-4 mt-3 text-sm">
            <button
              onClick={() => setModal("followings")}
              className="flex items-center space-x-1 group"
            >
              <span className="font-bold text-slate-900 dark:text-white group-hover:underline">
                {profile.followings?.length || 0}
              </span>
              <span className="text-slate-500 dark:text-slate-400">
                Following
              </span>
            </button>

            <button
              onClick={() => setModal("followers")}
              className="flex items-center space-x-1 group"
            >
              <span className="font-bold text-slate-900 dark:text-white group-hover:underline">
                {profile.followers?.length || 0}
              </span>
              <span className="text-slate-500 dark:text-slate-400">
                Followers
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Modals */}
      {modal === "followers" && (
        <UserListModal
          title="Followers"
          query={followersQuery}
          onClose={() => setModal(null)}
        />
      )}
      {modal === "followings" && (
        <UserListModal
          title="Following"
          query={followingsQuery}
          onClose={() => setModal(null)}
        />
      )}
    </>
  );
}

export default ProfileHeader;
