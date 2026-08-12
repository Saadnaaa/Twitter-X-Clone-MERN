import { useNavigate } from "react-router-dom";
import { HiArrowLeft } from "react-icons/hi";

import { useAuth } from "../hooks/useAuth";
import { useUsers } from "../hooks/useUsers";

import EditProfileForm from "../components/EditProfileForm";

function EditProfile() {
  const navigate = useNavigate();

  const { user } = useAuth();

  const { updateProfileMutation } = useUsers();

  if (!user) {
    return (
      <div className="min-h-screen bg-white dark:bg-black max-w-2xl mx-auto border-x border-slate-200 dark:border-slate-800 p-8 text-center text-slate-500">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-black text-slate-900 dark:text-white">
      <div className="max-w-2xl mx-auto border-x border-slate-200 dark:border-slate-800 bg-white dark:bg-black min-h-screen">
        {/* Navigation Header */}
        <div className="sticky top-0 z-20 backdrop-blur-md bg-white/80 dark:bg-black/80 border-b border-slate-200 dark:border-slate-800 px-4 py-3 flex items-center space-x-4">
          <button
            onClick={() => navigate(-1)}
            className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-900 text-slate-700 dark:text-slate-200 transition-colors"
            title="Back"
          >
            <HiArrowLeft className="text-lg" />
          </button>
          <h1 className="text-lg font-bold">Edit Profile</h1>
        </div>

        {/* Profile Form Container */}
        <div className="p-4 sm:p-6">
          <EditProfileForm
            user={user}
            updateProfileMutation={updateProfileMutation}
          />
        </div>
      </div>
    </div>
  );
}

export default EditProfile;
