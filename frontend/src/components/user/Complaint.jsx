import axios from "axios";
import React, { useState } from "react";

const Complaint = () => {

  const storedUser = localStorage.getItem("user");
  const user = storedUser ? JSON.parse(storedUser) : null;

  const [userComplaint, setUserComplaint] = useState({
    userId: user?._id || "",
    name: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    comment: "",
    status: "Pending",
    paymentStatus: "pending"
  });

  ////////////////// HANDLE CHANGE //////////////////

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUserComplaint((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  ////////////////// CLEAR //////////////////

  const handleClear = () => {
    setUserComplaint({
      userId: user?._id || "",
      name: "",
      address: "",
      city: "",
      state: "",
      pincode: "",
      comment: "",
      status: "Pending",
      paymentStatus: "pending"
    });
  };

  ////////////////// SUBMIT //////////////////

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!user?._id) {
      alert("User not logged in!");
      return;
    }

    try {
      await axios.post(
        `http://localhost:8000/Complaint/${user._id}`,
        userComplaint
      );

      alert("Complaint submitted successfully!");
      handleClear();

    } catch (err) {
      console.log("Submit error:", err);
      alert("Something went wrong!");
    }
  };

  /////////////////////////////////////////////////////////

  return (
    <div className="container mt-4">

      <div className="card shadow bg-dark text-white mb-4">
        <div className="card-body">
          <h3 className="text-center mb-4">Register Complaint</h3>

          <form onSubmit={handleSubmit} className="row">

            <div className="col-md-6 mb-3">
              <label>Name</label>
              <input
                name="name"
                value={userComplaint.name}
                onChange={handleChange}
                type="text"
                className="form-control"
                required
              />
            </div>

            <div className="col-md-6 mb-3">
              <label>Address</label>
              <input
                name="address"
                value={userComplaint.address}
                onChange={handleChange}
                type="text"
                className="form-control"
                required
              />
            </div>

            <div className="col-md-6 mb-3">
              <label>City</label>
              <input
                name="city"
                value={userComplaint.city}
                onChange={handleChange}
                type="text"
                className="form-control"
                required
              />
            </div>

            <div className="col-md-6 mb-3">
              <label>State</label>
              <input
                name="state"
                value={userComplaint.state}
                onChange={handleChange}
                type="text"
                className="form-control"
                required
              />
            </div>

            <div className="col-md-6 mb-3">
              <label>Pincode</label>
              <input
                name="pincode"
                value={userComplaint.pincode}
                onChange={handleChange}
                type="text"
                className="form-control"
                required
              />
            </div>

            <div className="col-12 mb-3">
              <label>Description</label>
              <textarea
                name="comment"
                value={userComplaint.comment}
                onChange={handleChange}
                className="form-control"
                rows="4"
                required
              ></textarea>
            </div>

            <div className="col-12 text-center">
              <button type="submit" className="btn btn-success px-4">
                Submit Complaint
              </button>

              <button
                type="button"
                onClick={handleClear}
                className="btn btn-secondary ms-3 px-4"
              >
                Clear
              </button>
            </div>

          </form>
        </div>
      </div>

    </div>
  );
};

export default Complaint;