import TweetCard from "./TweetCard";

function ProfileTweets({
  userTweetsQuery,
  user,
  deleteTweetMutation,
  likeUnlikeTweetMutation,
  commentMutation,
}) {
  return (
    <div>
      <h2>Tweets</h2>

      {userTweetsQuery.isLoading && <p>Loading tweets...</p>}

      {userTweetsQuery.isError && (
        <p>
          {userTweetsQuery.error?.response?.data?.message ||
            "Failed to load tweets"}
        </p>
      )}

      {userTweetsQuery.data?.length === 0 && <p>No tweets found</p>}

      {userTweetsQuery.data?.map((tweet) => (
        <TweetCard
          key={tweet._id}
          tweet={tweet}
          user={user}
          deleteTweetMutation={deleteTweetMutation}
          likeUnlikeTweetMutation={likeUnlikeTweetMutation}
          commentMutation={commentMutation}
        />
      ))}
    </div>
  );
}

export default ProfileTweets;
