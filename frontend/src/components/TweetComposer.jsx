import { useState } from "react";
import toast from "react-hot-toast";

function TweetComposer({ createTweetMutation }) {
  const [text, setText] = useState("");
  const [img, setImg] = useState("");

  // Image
  const handleImage = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onloadend = () => {
      setImg(reader.result);
    };

    reader.readAsDataURL(file);
  };

  // Create Tweet
  const handleCreateTweet = (e) => {
    e.preventDefault();

    if (!text && !img) {
      toast.error("Tweet must contain text or image");
      return;
    }

    createTweetMutation.mutate(
      {
        text,
        img,
      },
      {
        onSuccess: () => {
          toast.success("Tweet created successfully");

          setText("");
          setImg("");
        },

        onError: (error) => {
          toast.error(
            error.response?.data?.message || "Failed to create tweet",
          );
        },
      },
    );
  };

  return (
    <div>
      <h2>Create Tweet</h2>

      <form onSubmit={handleCreateTweet}>
        <textarea
          placeholder="What's happening?"
          value={text}
          onChange={(e) => setText(e.target.value)}
          maxLength={280}
        />

        <p>{text.length}/280</p>

        <input type="file" accept="image/*" onChange={handleImage} />

        {img && (
          <div>
            <img src={img} alt="Tweet preview" width="200" />
          </div>
        )}

        <button type="submit" disabled={createTweetMutation.isPending}>
          {createTweetMutation.isPending ? "Posting..." : "Post"}
        </button>
      </form>
    </div>
  );
}

export default TweetComposer;
