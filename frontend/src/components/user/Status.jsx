import axios from "axios";
import React, { useEffect, useState } from "react";
import Card from "react-bootstrap/Card";
import Alert from "react-bootstrap/Alert";
import { Button } from "react-bootstrap";
import ChatWindow from "../common/ChatWindow";
import Collapse from "react-bootstrap/Collapse";

const Status = () => {

  const [toggle, setToggle] = useState({});
  const [statusComplaints, setStatusComplaints] = useState([]);

  useEffect(() => {

    const storedUser = localStorage.getItem("user");
    const user = storedUser ? JSON.parse(storedUser) : null;

    if (!user?._id) return;

    axios.get(`http://localhost:8000/status/${user._id}`)
      .then((res) => {
        setStatusComplaints(res.data || []);
      })
      .catch((err) => {
        console.log("Fetch Error:", err);
      });

  }, []);

  const handleToggle = (complaintId) => {
    setToggle(prev => ({
      ...prev,
      [complaintId]: !prev[complaintId]
    }));
  };

  const handleDelete = (id) => {

    if (window.confirm("Are you sure you want to delete this complaint?")) {

      axios.delete(`http://localhost:8000/deleteComplaint/${id}`)
        .then(() => {

          alert("Complaint Deleted Successfully");

          setStatusComplaints(prev =>
            prev.filter(c => c._id !== id)
          );

        })
        .catch((err) => {
          console.log(err);
          alert("Error deleting complaint");
        });
    }
  };

  return (
    <div style={{ margin: "30px" }}>

      {statusComplaints.length === 0 ? (

        <Alert variant="info">
          <Alert.Heading>No complaints to show</Alert.Heading>
        </Alert>

      ) : (

        statusComplaints.map((complaint) => {

          const open = toggle[complaint._id] || false;

          return (

            <Card
              key={complaint._id}
              style={{
                marginBottom: "25px",
                padding: "10px"
              }}
            >

              <Card.Body>

                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    flexWrap: "wrap",
                    gap: "20px"
                  }}
                >

                  {/* LEFT SECTION */}
                  <div style={{ flex: "1 1 55%" }}>

                    <h4 style={{ marginBottom: "15px" }}>
                      {complaint.name}
                    </h4>

                    <p><b>Address:</b> {complaint.address}</p>
                    <p><b>City:</b> {complaint.city}</p>
                    <p><b>State:</b> {complaint.state}</p>
                    <p><b>Pincode:</b> {complaint.pincode}</p>
                    <p><b>Comment:</b> {complaint.comment}</p>

                    <p>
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
                    </p>

                    

                    <div style={{ marginTop: "15px" }}>

                      <Button
                        variant="primary"
                        onClick={() => handleToggle(complaint._id)}
                        style={{ marginRight: "10px" }}
                      >
                        Message
                      </Button>

                      <Button
                        variant="danger"
                        onClick={() => handleDelete(complaint._id)}
                      >
                        Delete
                      </Button>

                    </div>

                    <Collapse in={open}>
                      <div>
                        <Card body style={{ marginTop: "15px" }}>
                          <ChatWindow
                            complaintId={complaint._id}
                            name={complaint.name}
                          />
                        </Card>
                      </div>
                    </Collapse>

                  </div>

                  {/* RIGHT SECTION - PAYMENT */}
                  {complaint.status === "Resolved" && (

                    <div
                      style={{
                        flex: "1 1 35%",
                        border: "1px solid #ddd",
                        borderRadius: "10px",
                        padding: "20px",
                        backgroundColor: "#f9f9f9",
                        textAlign: "center",
                        minWidth: "280px"
                      }}
                    >

                      <h5 style={{ marginBottom: "15px" }}>
                        💰 Payment Section
                      </h5>

                      <p style={{ color: "blue", fontWeight: "bold" }}>
                        Please pay the service amount if you are satisfied with the service 😊
                      </p>

                      <img
                        src="/qr.jpg"
                        alt="QR Code"
                        style={{
                          width: "200px",
                          height: "200px",
                          objectFit: "contain",
                          marginBottom: "15px"
                        }}
                      />

                      {complaint.paymentStatus === "paid" && (
                        <p style={{
                          color: "green",
                          fontWeight: "bold",
                          fontSize: "18px"
                        }}>
                          ✅ Paid Successfully
                        </p>
                      )}

                    </div>

                  )}

                </div>

              </Card.Body>

            </Card>

          );
        })

      )}

    </div>
  );
};

export default Status;