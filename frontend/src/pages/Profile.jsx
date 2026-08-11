import { useParams } from "react-router-dom";

import { useAuth } from "../hooks/useAuth";
import { useUsers } from "../hooks/useUsers";
import { useTweets } from "../hooks/useTweets";

import ProfileHeader from "../components/ProfileHeader";
import ProfileTweets from "../components/ProfileTweets";

function Profile() {
  const { username } = useParams();

  const { user } = useAuth();

  const { profileQuery, followMutation } = useUsers(username);

  const profile = profileQuery.data;

  const {
    userTweetsQuery,
    deleteTweetMutation,
    likeUnlikeTweetMutation,
    commentMutation,
  } = useTweets(username, profile?._id);

  if (profileQuery.isLoading) {
    return <p>Loading profile...</p>;
  }

  if (profileQuery.isError) {
    return (
      <p>
        {profileQuery.error?.response?.data?.message ||
          "Failed to load profile"}
      </p>
    );
  }

  return (
    <div>
      <ProfileHeader
        profile={profile}
        user={user}
        followMutation={followMutation}
      />

      <hr />

      <ProfileTweets
        userTweetsQuery={userTweetsQuery}
        user={user}
        deleteTweetMutation={deleteTweetMutation}
        likeUnlikeTweetMutation={likeUnlikeTweetMutation}
        commentMutation={commentMutation}
      />
    </div>
  );
}

export default Profile;
