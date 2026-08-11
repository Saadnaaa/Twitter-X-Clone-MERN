function Comment({ comment }) {
  return (
    <div>
      <strong>{comment.user?.username}</strong>

      <p>{comment.text}</p>
    </div>
  );
}

export default Comment;
