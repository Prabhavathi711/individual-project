const mongoose = require("mongoose");

/**************** USER SCHEMA ****************/

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, "Invalid Email Format"],
    },

    password: {
      type: String,
      required: true,
      trim: true,
      minlength: 4,
    },

    phone: {
      type: String,
      required: true,
      trim: true,
      minlength: 10,
    },

    userType: {
      type: String,
      required: true,
      enum: ["Admin", "Agent", "Ordinary"],
    },

    work: {
      type: String,
      default: "",
      trim: true,
    },
  },
  { timestamps: true }
);

/* ✅ Auto Clean Before Save */
userSchema.pre("save", function (next) {
  if (this.email) {
    this.email = this.email.trim().toLowerCase();
  }

  if (this.password) {
    this.password = this.password.trim();
  }

  next();
});

const UserSchema = mongoose.model("user_Schema", userSchema);

/**************** COMPLAINT SCHEMA ****************/

const complaintSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "user_Schema",
      required: true,
    },

    name: { type: String, required: true },

    address: { type: String, required: true },

    city: { type: String, required: true },

    state: { type: String, required: true },

    pincode: {
      type: String,
      required: true,
      minlength: 4,
    },

    comment: {
      type: String,
      required: true,
    },

    status: {
      type: String,
      enum: ["pending", "in-progress", "resolved"],
      default: "pending",
    },

    /* 🔥 ADDED THIS FIELD (VERY IMPORTANT) */
    assignedAgent: {
      type: String,
      default: "",
    },

    paymentStatus: {
      type: String,
      enum: ["unpaid", "paid"],
      default: "unpaid",
    },

    paymentAmount: {
      type: Number,
      default: 100,
    },

    paymentDate: {
      type: Date,
      default: null,
    },

    paymentMessage: {
      type: String,
      default: "",
    },
  },
  { timestamps: true }
);

const ComplaintSchema = mongoose.model(
  "complaint_schema",
  complaintSchema
);

/**************** ASSIGNED COMPLAINT ****************/

const assignedSchema = new mongoose.Schema(
  {
    agentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "user_Schema",
      required: true,
    },

    complaintId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "complaint_schema",
      required: true,
    },

    status: {
      type: String,
      enum: ["pending", "accepted", "resolved"],
      default: "pending",
    },

    agentName: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

const AssignedComplaint = mongoose.model(
  "assigned_complaint",
  assignedSchema
);

/**************** CHAT SCHEMA ****************/

const messageSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },

    message: {
      type: String,
      required: true,
    },

    complaintId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "complaint_schema",
      required: true,
    },
  },
  { timestamps: true }
);

const MessageSchema = mongoose.model("message", messageSchema);

/**************** EXPORT ****************/

module.exports = {
  UserSchema,
  ComplaintSchema,
  AssignedComplaint,
  MessageSchema,
};