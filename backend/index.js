const express = require("express");
const cors = require("cors");
require("./config");

const {
  UserSchema,
  ComplaintSchema,
  AssignedComplaint,
  MessageSchema,
} = require("./Schema");

const app = express();
const PORT = 8000;

/**************** MIDDLEWARE ****************/

app.use(express.json());

app.use(
  cors({
    origin: "http://localhost:3000",
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
    credentials: true,
  })
);

/**************** SIGNUP ****************/

app.post("/SignUp", async (req, res) => {
  try {
    const { name, email, password, phone, userType, work } = req.body;

    if (!name || !email || !password || !phone || !userType) {
      return res.status(400).json({
        message: "All fields required",
      });
    }

    const cleanEmail = email.trim().toLowerCase();
    const existingUser = await UserSchema.findOne({ email: cleanEmail });

    if (existingUser) {
      return res.status(400).json({
        message: "Email already exists",
      });
    }

    const newUser = new UserSchema({
      name: name.trim(),
      email: cleanEmail,
      password: password.trim(),
      phone,
      userType,
      work: userType === "Agent" ? work : "",
    });

    await newUser.save();
    res.json({ message: "Signup Successful" });

  } catch (error) {
    console.log("Signup Error:", error);
    res.status(500).json({ error: "Signup Failed" });
  }
});

/**************** LOGIN ****************/

app.post("/Login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "Email and Password Required",
      });
    }

    const cleanedEmail = email.trim().toLowerCase();
    const cleanedPassword = password.trim();

    const user = await UserSchema.findOne({
      email: cleanedEmail,
    });

    if (!user) {
      return res.status(401).json({
        message: "User Not Found",
      });
    }

    if (user.password !== cleanedPassword) {
      return res.status(401).json({
        message: "Incorrect Password",
      });
    }

    res.json({
      message: "Login Successful",
      _id: user._id,
      name: user.name,
      email: user.email,
      userType: user.userType,
    });

  } catch (error) {
    res.status(500).json({
      message: "Server Error",
    });
  }
});

/**************** FETCH USERS ****************/

app.get("/AgentUsers", async (req, res) => {
  try {
    const agents = await UserSchema.find({ userType: "Agent" });
    res.json(agents);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch agents" });
  }
});

app.get("/OrdinaryUsers", async (req, res) => {
  try {
    const users = await UserSchema.find({ userType: "Ordinary" });
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch users" });
  }
});

/**************** UPDATE AGENT ****************/

app.put("/AgentUsers/:id", async (req, res) => {
  try {
    const updated = await UserSchema.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(updated);
  } catch (error) {
    res.status(500).json({ error: "Agent Update Failed" });
  }
});

/**************** DELETE AGENT ****************/

app.delete("/AgentUsers/:id", async (req, res) => {
  try {
    await UserSchema.findByIdAndDelete(req.params.id);
    res.json({ message: "Agent Deleted Successfully" });
  } catch (error) {
    res.status(500).json({ error: "Agent Delete Failed" });
  }
});

/**************** DELETE ORDINARY USER ****************/

app.delete("/OrdinaryUsers/:id", async (req, res) => {
  try {
    const user = await UserSchema.findById(req.params.id);

    if (!user) {
      return res.status(404).json({ error: "User Not Found" });
    }

    if (user.userType !== "Ordinary") {
      return res.status(400).json({ error: "Not an Ordinary User" });
    }

    await UserSchema.findByIdAndDelete(req.params.id);
    res.json({ message: "User Deleted Successfully" });

  } catch (error) {
    console.log("User Delete Error:", error);
    res.status(500).json({ error: "User Delete Failed" });
  }
});

/**************** ADD COMPLAINT ****************/

app.post("/Complaint/:id", async (req, res) => {
  try {
    const complaint = new ComplaintSchema({
      userId: req.params.id,
      ...req.body,
      status: "pending",
      paymentStatus: "unpaid",
      paymentDate: null,
      assignedAgent: "",
    });

    const saved = await complaint.save();
    res.json(saved);

  } catch (error) {
    res.status(500).json({ error: "Complaint Failed" });
  }
});

/**************** FETCH STATUS ****************/

app.get("/status/:id", async (req, res) => {
  try {
    const complaints = await ComplaintSchema.find({
      userId: req.params.id,
    });
    res.json(complaints);
  } catch (error) {
    res.status(500).json({ error: "Failed" });
  }
});

app.get("/status", async (req, res) => {
  try {
    const complaints = await ComplaintSchema.find();
    res.json(complaints);
  } catch (error) {
    res.status(500).json({ error: "Failed" });
  }
});

/**************** ASSIGN COMPLAINT (UPDATED PROPERLY) ****************/

app.post("/assignedComplaints", async (req, res) => {
  try {
    const { agentId, complaintId, agentName } = req.body;

    if (!agentId || !complaintId || !agentName) {
      return res.status(400).json({ message: "Missing Data" });
    }

    await AssignedComplaint.deleteMany({ complaintId });

    await AssignedComplaint.create({
      agentId,
      complaintId,
      agentName,
      status: "accepted",
    });

    const updatedComplaint = await ComplaintSchema.findByIdAndUpdate(
      complaintId,
      {
        assignedAgent: agentName,
        status: "in-progress",
      },
      { new: true }
    );

    if (!updatedComplaint) {
      return res.status(404).json({ message: "Complaint Not Found" });
    }

    res.json({
      message: "Assigned Successfully",
      complaint: updatedComplaint,
    });

  } catch (error) {
    console.log("Assign Error:", error);
    res.status(500).json({ error: "Assign Failed" });
  }
});

/**************** AGENT COMPLAINTS ****************/

app.get("/allcomplaints/:agentId", async (req, res) => {
  try {
    const assigned = await AssignedComplaint
      .find({ agentId: req.params.agentId })
      .populate("complaintId");

    const complaints = assigned.map(a => a.complaintId);
    res.json(complaints);

  } catch (error) {
    res.status(500).json({ error: "Failed" });
  }
});

/**************** UPDATE COMPLAINT ****************/

app.put("/complaint/:id", async (req, res) => {
  try {
    const { status } = req.body;

    const updated = await ComplaintSchema.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    // 🔥 ALSO UPDATE assignedComplaints COLLECTION
    if (status === "resolved") {
      await AssignedComplaint.updateMany(
        { complaintId: req.params.id },
        { status: "resolved" }
      );
    }

    res.json(updated);

  } catch (error) {
    res.status(500).json({ error: "Update Failed" });
  }
});

/**************** CONFIRM PAYMENT ****************/

app.put("/confirmPayment/:id", async (req, res) => {
  try {
    const updatedComplaint = await ComplaintSchema.findByIdAndUpdate(
      req.params.id,
      {
        paymentStatus: "paid",
        paymentDate: new Date(),
        paymentMessage: "Paid Successfully",
      },
      { new: true }
    );

    res.json({
      message: "Payment Confirmed",
      complaint: updatedComplaint,
    });

  } catch (error) {
    res.status(500).json({ error: "Payment Failed" });
  }
});

/**************** DELETE COMPLAINT ****************/

app.delete("/deleteComplaint/:id", async (req, res) => {
  try {
    const complaint = await ComplaintSchema.findById(req.params.id);

    if (!complaint) {
      return res.status(404).json({ error: "Not Found" });
    }

    if (complaint.paymentStatus === "paid") {
      return res.status(400).json({
        error: "Cannot delete paid complaint",
      });
    }

    await ComplaintSchema.findByIdAndDelete(req.params.id);
    await AssignedComplaint.deleteMany({ complaintId: req.params.id });
    await MessageSchema.deleteMany({ complaintId: req.params.id });

    res.json({ message: "Deleted Successfully" });

  } catch (error) {
    res.status(500).json({ error: "Delete Failed" });
  }
});

/**************** CHAT ****************/

app.post("/messages", async (req, res) => {
  try {
    const message = new MessageSchema(req.body);
    const saved = await message.save();
    res.json(saved);
  } catch (error) {
    res.status(500).json({ error: "Message Failed" });
  }
});

app.get("/messages/:complaintId", async (req, res) => {
  try {
    const messages = await MessageSchema
      .find({ complaintId: req.params.complaintId })
      .sort("-createdAt");

    res.json(messages);

  } catch (error) {
    res.status(500).json({ error: "Message Error" });
  }
});

/**************** SERVER ****************/

app.listen(PORT, () => {
  console.log("🚀 Server Started on Port 8000");
});