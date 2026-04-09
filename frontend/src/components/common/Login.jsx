import { toast } from "react-toastify";
import axios from "axios";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Container from "react-bootstrap/Container";
import Navbar from "react-bootstrap/Navbar";
import Footer from "./FooterC";

const Login = () => {

  const navigate = useNavigate();

  const [user, setUser] = useState({
    email: "",
    password: ""
  });

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setUser({
      ...user,
      [name]: value
    });
  };

  const handleSubmit = async (e) => {

    e.preventDefault();
    setErrorMsg("");

    try {

      setLoading(true);

      const requestData = {
        email: user.email.trim(),
        password: user.password.trim()
      };

      console.log("📤 Sending Login Request:", requestData);

      const res = await axios.post(
        "http://localhost:8000/Login",
        requestData
      );

      console.log("✅ Login Response:", res.data);

      localStorage.setItem("user", JSON.stringify(res.data));

      toast.success("Login Successful ✅");   // ✅ Notification added

      const userType = res.data.userType;

      if (userType === "Admin") {
        navigate("/AdminHome");
      }
      else if (userType === "Agent") {
        navigate("/AgentHome");
      }
      else if (userType === "Ordinary") {
        navigate("/HomePage");
      }
      else {
        navigate("/Login");
      }

    } catch (error) {

      console.log("❌ Login Error:", error.response?.data || error);

      const message =
        error.response?.data?.message ||
        "Invalid Email or Password";

      setErrorMsg(message);

      toast.error(message);   // ❌ Error notification added

    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar bg="dark" variant="dark">
        <Container>
          <Navbar.Brand>ComplaintCare</Navbar.Brand>
        </Container>
      </Navbar>

      <div className="d-flex justify-content-center align-items-center vh-100">

        <div className="card p-4 bg-dark text-white" style={{ width: "400px" }}>

          <h3 className="text-center">Login</h3>

          {errorMsg && (
            <div className="alert alert-danger text-center">
              {errorMsg}
            </div>
          )}

          <form onSubmit={handleSubmit}>

            <input
              type="email"
              name="email"
              placeholder="Email"
              className="form-control mb-3"
              value={user.email}
              onChange={handleChange}
              required
            />

            <input
              type="password"
              name="password"
              placeholder="Password"
              className="form-control mb-3"
              value={user.password}
              onChange={handleChange}
              required
            />

            <button
              className="btn btn-primary w-100"
              type="submit"
              disabled={loading}
            >
              {loading ? "Logging in..." : "Login"}
            </button>

          </form>

          <p className="mt-3 text-center">
            No Account?
            <Link to="/signup"> SignUp</Link>
          </p>

        </div>
      </div>

      <Footer />
    </>
  );
};

export default Login;
