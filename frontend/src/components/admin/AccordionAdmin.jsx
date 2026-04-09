import React, { useState, useEffect } from "react";
import Accordion from "react-bootstrap/Accordion";
import Card from "react-bootstrap/Card";
import Dropdown from "react-bootstrap/Dropdown";
import Alert from "react-bootstrap/Alert";
import Spinner from "react-bootstrap/Spinner";
import Button from "react-bootstrap/Button";
import Footer from "../common/FooterC";
import axios from "axios";
import { toast } from "react-toastify";

const AccordionAdmin = () => {
  const [complaintList, setComplaintList] = useState([]);
  const [agentList, setAgentList] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const complaints = await axios.get(
        "http://localhost:8000/status"
      );

      const agents = await axios.get(
        "http://localhost:8000/AgentUsers"
      );

      setComplaintList(complaints.data);
      setAgentList(agents.data);
    } catch (error) {
      console.log("Error fetching data:", error);
      toast.error("Error loading data");
    } finally {
      setLoading(false);
    }
  };

  const handleSelection = async (agent, complaint) => {
    try {
      const assignedComplaint = {
        agentId: agent._id,
        complaintId: complaint._id,
        agentName: agent.name,
        status: "accepted",
      };

      await axios.post(
        "http://localhost:8000/assignedComplaints",
        assignedComplaint
      );

      setComplaintList((prev) =>
        prev.map((c) =>
          c._id === complaint._id
            ? {
                ...c,
                status: "in-progress",
                assignedAgent: agent.name,
              }
            : c
        )
      );

      toast.success(`Complaint assigned to ${agent.name}`);
    } catch (error) {
      console.log("Assignment error:", error);
      toast.error("Something went wrong while assigning.");
    }
  };

  const deleteComplaint = async (id) => {
    try {
      if (!window.confirm("Delete this complaint?")) return;

      await axios.delete(
        `http://localhost:8000/deleteComplaint/${id}`
      );

      setComplaintList((prev) =>
        prev.filter((c) => c._id !== id)
      );

      toast.success("Complaint deleted successfully");
    } catch (error) {
      console.log("Delete failed:", error);
      toast.error("Unable to delete complaint");
    }
  };

  if (loading) {
    return (
      <div className="text-center mt-5">
        <Spinner animation="border" />
      </div>
    );
  }

  return (
    <div>
      <Accordion alwaysOpen>

        {/* ================= COMPLAINTS ================= */}

        <Accordion.Item eventKey="0">
          <Accordion.Header>
            Users Complaints
          </Accordion.Header>

          <Accordion.Body style={{ background: "#f4f9ff" }}>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "15px",
              }}
            >
              {complaintList.length > 0 ? (
                complaintList.map((complaint) => {

                  const isAssigned =
                    complaint.assignedAgent &&
                    complaint.assignedAgent !== null &&
                    complaint.assignedAgent !== "";

                  return (
                    <Card
                      key={complaint._id}
                      style={{ width: "18rem", position: "relative" }}
                      className="shadow-sm"
                    >

                      {/* DELETE BUTTON */}

                      <span
                        onClick={() =>
                          deleteComplaint(complaint._id)
                        }
                        style={{
                          position: "absolute",
                          top: "8px",
                          right: "10px",
                          cursor: "pointer",
                          fontSize: "5px",
                          color: "red",
                        }}
                        title="Delete Complaint"
                      >
                        ❌
                      </span>

                      <Card.Body style={{ textAlign: "center" }}>
                        <Card.Title>
                          {complaint.name}
                        </Card.Title>

                        <div style={{ fontSize: "14px" }}>
                          <Card.Text>
                            <b>Address:</b> {complaint.address}
                          </Card.Text>

                          <Card.Text>
                            <b>City:</b> {complaint.city}
                          </Card.Text>

                          <Card.Text>
                            <b>State:</b> {complaint.state}
                          </Card.Text>

                          <Card.Text>
                            <b>Pincode:</b> {complaint.pincode}
                          </Card.Text>

                          <Card.Text>
                            <b>Comment:</b> {complaint.comment}
                          </Card.Text>

                          <Card.Text>
                            <b>Status:</b>{" "}
                            <span
                              style={{
                                color:
                                  complaint.status === "Resolved"
                                    ? "green"
                                    : complaint.status === "in-progress"
                                    ? "orange"
                                    : "red",
                                fontWeight: "bold",
                              }}
                            >
                              {complaint.status}
                            </span>
                          </Card.Text>

                          {isAssigned && (
                            <Card.Text>
                              <b>Assigned To:</b>{" "}
                              {complaint.assignedAgent}
                            </Card.Text>
                          )}
                        </div>

                        {!isAssigned ? (

                          <Dropdown className="mt-3">
                            <Dropdown.Toggle variant="primary">
                              Assign Agent
                            </Dropdown.Toggle>

                            {/* SCROLLABLE AGENT LIST */}

                            <Dropdown.Menu
                              style={{
                                maxHeight: "200px",
                                overflowY: "auto",
                              }}
                            >
                              {agentList.length > 0 ? (
                                agentList.map((agent) => (
                                  <Dropdown.Item
                                    key={agent._id}
                                    onClick={() =>
                                      handleSelection(agent, complaint)
                                    }
                                  >
                                    {agent.name}
                                  </Dropdown.Item>
                                ))
                              ) : (
                                <Dropdown.Item disabled>
                                  No Agents Available
                                </Dropdown.Item>
                              )}
                            </Dropdown.Menu>
                          </Dropdown>

                        ) : (
                          <>
                            <Button
                              variant="success"
                              className="mt-3 w-100"
                              disabled
                            >
                              Assigned
                            </Button>

                            <Dropdown className="mt-2">
                              <Dropdown.Toggle
                                variant="warning"
                                className="w-100"
                              >
                                Re-Assign
                              </Dropdown.Toggle>

                              {/* SCROLLABLE REASSIGN LIST */}

                              <Dropdown.Menu
                                style={{
                                  maxHeight: "200px",
                                  overflowY: "auto",
                                }}
                              >
                                {agentList.length > 0 ? (
                                  agentList.map((agent) => (
                                    <Dropdown.Item
                                      key={agent._id}
                                      onClick={() =>
                                        handleSelection(agent, complaint)
                                      }
                                    >
                                      {agent.name}
                                    </Dropdown.Item>
                                  ))
                                ) : (
                                  <Dropdown.Item disabled>
                                    No Agents Available
                                  </Dropdown.Item>
                                )}
                              </Dropdown.Menu>
                            </Dropdown>
                          </>
                        )}

                      </Card.Body>
                    </Card>
                  );
                })
              ) : (
                <Alert variant="info">
                  No complaints to show
                </Alert>
              )}
            </div>
          </Accordion.Body>
        </Accordion.Item>

        {/* ================= AGENTS ================= */}

        <Accordion.Item eventKey="1">
          <Accordion.Header>
            Agents
          </Accordion.Header>

          <Accordion.Body style={{ background: "#f4f9ff" }}>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "15px",
              }}
            >
              {agentList.length > 0 ? (
                agentList.map((agent) => (
                  <Card
                    key={agent._id}
                    style={{ width: "18rem" }}
                    className="shadow-sm"
                  >
                    <Card.Body>
                      <Card.Title>
                        {agent.name}
                      </Card.Title>

                      <Card.Text>
                        <b>Email:</b> {agent.email}
                      </Card.Text>

                      <Card.Text>
                        <b>Work:</b> {agent.work}
                      </Card.Text>
                    </Card.Body>
                  </Card>
                ))
              ) : (
                <Alert variant="info">
                  No Agents to show
                </Alert>
              )}
            </div>
          </Accordion.Body>
        </Accordion.Item>

      </Accordion>

      <Footer />
    </div>
  );
};

export default AccordionAdmin;
