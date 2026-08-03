import { Link } from "react-router-dom";
import { useState } from "react";

import { MdOutlineMail } from "react-icons/md";
import { FaUser } from "react-icons/fa";
import { MdPassword } from "react-icons/md";
import { MdDriveFileRenameOutline } from "react-icons/md";
import TwitterBirdIcon from "../../../components/svgs/TwitterLogo";

const SignUpPage = () => {
  const [formData, setFormData] = useState({
    email: "",
    username: "",
    fullName: "",
    password: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const isError = false;

  return (
    <div className="max-w-screen-xl mx-auto flex min-h-screen px-6 sm:px-10">
      {/* Left side hero logo */}
      <div className="flex-1 hidden lg:flex items-center justify-center p-8">
        <TwitterBirdIcon className="w-full max-w-sm fill-current text-base-content" />
      </div>

      {/* Right side form block */}
      <div className="flex-1 flex flex-col justify-center items-center py-10 w-full">
        <div className="w-full max-w-md flex flex-col gap-6">
          <form className="flex flex-col gap-4 w-full" onSubmit={handleSubmit}>
            <TwitterBirdIcon className="w-12 h-12 lg:hidden fill-current text-base-content mb-2" />

            <h1 className="text-3xl sm:text-4xl font-extrabold text-base-content">
              Join today.
            </h1>

            {/* Email Field */}
            <div className="form-control w-full">
              <label className="input input-bordered rounded-lg flex items-center gap-3 w-full focus-within:outline-none focus-within:border-primary">
                <MdOutlineMail className="text-xl text-base-content/60 flex-shrink-0" />
                <input
                  type="email"
                  className="grow bg-transparent text-base-content focus:outline-none"
                  placeholder="Email"
                  name="email"
                  onChange={handleInputChange}
                  value={formData.email}
                />
              </label>
            </div>

            {/* Username & Full Name Fields */}
            <div className="flex flex-col sm:flex-row gap-4 w-full">
              <div className="form-control flex-1">
                <label className="input input-bordered rounded-lg flex items-center gap-3 w-full focus-within:outline-none focus-within:border-primary">
                  <FaUser className="text-lg text-base-content/60 flex-shrink-0" />
                  <input
                    type="text"
                    className="grow bg-transparent text-base-content focus:outline-none min-w-0"
                    placeholder="Username"
                    name="username"
                    onChange={handleInputChange}
                    value={formData.username}
                  />
                </label>
              </div>

              <div className="form-control flex-1">
                <label className="input input-bordered rounded-lg flex items-center gap-3 w-full focus-within:outline-none focus-within:border-primary">
                  <MdDriveFileRenameOutline className="text-xl text-base-content/60 flex-shrink-0" />
                  <input
                    type="text"
                    className="grow bg-transparent text-base-content focus:outline-none min-w-0"
                    placeholder="Full Name"
                    name="fullName"
                    onChange={handleInputChange}
                    value={formData.fullName}
                  />
                </label>
              </div>
            </div>

            {/* Password Field */}
            <div className="form-control w-full">
              <label className="input input-bordered rounded-lg flex items-center gap-3 w-full focus-within:outline-none focus-within:border-primary">
                <MdPassword className="text-xl text-base-content/60 flex-shrink-0" />
                <input
                  type="password"
                  className="grow bg-transparent text-base-content focus:outline-none"
                  placeholder="Password"
                  name="password"
                  onChange={handleInputChange}
                  value={formData.password}
                />
              </label>
            </div>

            {/* Submit Button */}
            <button className="btn btn-primary rounded-full text-primary-content font-semibold mt-2 w-full">
              Sign up
            </button>

            {isError && (
              <p className="text-error text-sm font-medium mt-1">
                Something went wrong
              </p>
            )}
          </form>

          {/* Sign in section */}
          <div className="flex flex-col gap-3 pt-4 border-t border-base-300">
            <p className="text-base-content text-base font-medium">
              Already have an account?
            </p>
            <Link to="/login" className="w-full">
              <button className="btn btn-outline btn-primary rounded-full w-full font-semibold">
                Sign in
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignUpPage;
