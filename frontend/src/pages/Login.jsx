import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import { useAuth } from "../hooks/useAuth";
import { TwitterBirdIcon } from "../components/svgs/TwitterBirdIcon";

function Login() {
  const navigate = useNavigate();

  const { loginMutation } = useAuth();

  const [formData, setFormData] = useState({
    username: "",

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

    loginMutation.mutate(formData, {
      onSuccess: (data) => {
        toast.success("Login successful");

        navigate("/");
      },

      onError: (error) => {
        toast.error(error.response?.data?.message || "Invalid credentials");
      },
    });
  };

  return (
    <div>
      <div>
        <TwitterBirdIcon />
      </div>
      <h1>Login</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="username"
          name="username"
          placeholder="username"
          value={formData.username}
          onChange={handleChange}
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
        />

        <button type="submit" disabled={loginMutation.isPending}>
          {loginMutation.isPending ? "Logging in..." : "Login"}
        </button>
      </form>
    </div>
  );
}

export default Login;
