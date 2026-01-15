import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { createUser, updateUser } from "../features/users/userSlice";
import "./SignUp.css";

const SignUp = () => {
  const [user, setUser] = useState({});
  const dispatch = useDispatch();
  const { editData } = useSelector((state) => state.users);

  useEffect(() => {
    setUser(editData);
  }, [editData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUser({ ...user, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(createUser(user));
    setUser({});
  };

  return (
    <div className="signup-page">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-5">
            <div className="signup-card">
              <h2 className="signup-title">
                {editData.id ? "Update User" : "Sign Up"}
              </h2>

              <form onSubmit={handleSubmit}>
                {/* Username */}
                <div className="input-group-custom">
                  <input
                    type="text"
                    name="username"
                    placeholder=" "
                    value={user.username || ""}
                    onChange={handleChange}
                  />
                  <label>Username</label>
                </div>

                {/* Email */}
                <div className="input-group-custom">
                  <input
                    type="email"
                    name="email"
                    placeholder=" "
                    value={user.email || ""}
                    onChange={handleChange}
                  />
                  <label>Email Address</label>
                </div>

                {/* Password */}
                <div className="input-group-custom">
                  <input
                    type="password"
                    name="password"
                    placeholder=" "
                    value={user.password || ""}
                    onChange={handleChange}
                  />
                  <label>Password</label>
                </div>

                {editData.id ? (
                  <button
                    type="button"
                    className="btn signup-btn"
                    onClick={() => dispatch(updateUser(user))}
                  >
                    Update
                  </button>
                ) : (
                  <button type="submit" className="btn signup-btn">
                    Sign Up
                  </button>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
