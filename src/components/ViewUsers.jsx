import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { deleteUser, editUser, getAllUsers } from "../features/users/userSlice";
import "./ViewUsers.css";

const ViewUsers = () => {
  const { users } = useSelector((state) => state.users);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getAllUsers());
  }, [dispatch]);

  return (
    <div className="view-page">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12">
            <div className="table-card">
              <h3 className="table-title">User Data</h3>

              <div className="table-responsive">
                <table className="table custom-table">
                  <thead>
                    <tr>
                      <th>Sr. No</th>
                      <th>Username</th>
                      <th>Email</th>
                      <th>Password</th>
                      <th>Action</th>
                    </tr>
                  </thead>

                  <tbody>
                    {users?.length > 0 ? (
                      users.map((user, index) => {
                        const { id, username, password, email } = user;
                        return (
                          <tr key={id}>
                            <td>{index + 1}</td>
                            <td>{username}</td>
                            <td>{email}</td>
                            <td>{password}</td>
                            <td>
                              <button
                                className="btn-edit"
                                onClick={() => dispatch(editUser(id))}
                              >
                                Edit
                              </button>

                              <button
                                className="btn-delete"
                                onClick={() => dispatch(deleteUser(id))}
                              >
                                Delete
                              </button>
                            </td>
                          </tr>
                        );
                      })
                    ) : (
                      <tr>
                        <td colSpan="5" className="text-center text-muted">
                          No users found
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewUsers;
