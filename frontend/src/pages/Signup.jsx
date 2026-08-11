import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import { useAuth } from "../hooks/useAuth";
import { TwitterBirdIcon } from "../components/svgs/TwitterBirdIcon";

function Signup() {
  const navigate = useNavigate();

  const { signupMutation } = useAuth();

  const [formData, setFormData] = useState({
    fullname: "",

    username: "",

    email: "",

    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,

      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    signupMutation.mutate(formData, {
      onSuccess: (data) => {
        toast.success("Account created successfully");

        navigate("/");
      },

      onError: (error) => {
        toast.error(error.response?.data?.message || "Signup failed");
      },
    });
  };

  return (
    <div>
      <div>
        <TwitterBirdIcon />
      </div>
      <h1>Signup</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="fullname"
          placeholder="Full Name"
          value={formData.fullname}
          onChange={handleChange}
        />

        <input
          type="text"
          name="username"
          placeholder="Username"
          value={formData.username}
          onChange={handleChange}
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
        />

        <button type="submit" disabled={signupMutation.isPending}>
          {signupMutation.isPending ? "Creating..." : "Signup"}
        </button>
      </form>
    </div>
  );
}

export default Signup;
