import React, { useEffect, useState } from "react";
import Button from "react-bootstrap/Button";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import { useNavigate } from "react-router-dom";

import UserInfo from "./UserInfo";
import AccordionAdmin from "./AccordionAdmin";
import AgentInfo from "./AgentInfo";

const AdminHome = () => {
  const navigate = useNavigate();
  const [activeComponent, setActiveComponent] = useState("dashboard");
  const [userName, setUserName] = useState("");
  const [isAuthorized, setIsAuthorized] = useState(false);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");

    if (!storedUser) {
      navigate("/");
      return;
    }

    try {
      const user = JSON.parse(storedUser);

      if (user.userType !== "Admin") {
        navigate("/");
        return;
      }

      setUserName(user.name);
      setIsAuthorized(true);
    } catch (error) {
      localStorage.removeItem("user");
      navigate("/");
    }
  }, [navigate]);

  const handleNavClick = (component) => {
    setActiveComponent(component);
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  // Prevent render before checking auth
  if (!isAuthorized) return null;

  return (
    <>
      <Navbar bg="dark" expand="lg" className="px-3">
        <Container fluid>
          <Navbar.Brand className="text-white">
            Hi Admin {userName}
          </Navbar.Brand>

          <Navbar.Toggle aria-controls="admin-navbar" />

          <Navbar.Collapse id="admin-navbar">
            <Nav className="me-auto">

              <Nav.Link
                active={activeComponent === "dashboard"}
                onClick={() => handleNavClick("dashboard")}
                className="text-light"
              >
                Dashboard
              </Nav.Link>

              <Nav.Link
                active={activeComponent === "users"}
                onClick={() => handleNavClick("users")}
                className="text-light"
              >
                Users
              </Nav.Link>

              <Nav.Link
                active={activeComponent === "agents"}
                onClick={() => handleNavClick("agents")}
                className="text-light"
              >
                Agents
              </Nav.Link>

            </Nav>

            <Button variant="outline-danger" onClick={handleLogout}>
              Log Out
            </Button>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      <div className="p-4">
        {activeComponent === "dashboard" && <AccordionAdmin />}
        {activeComponent === "users" && <UserInfo />}
        {activeComponent === "agents" && <AgentInfo />}
      </div>
    </>
  );
};

export default AdminHome;