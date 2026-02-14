const mongoose = require("mongoose");

const FeedbackSchema = new mongoose.Schema({
    customerId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Customer",
        required: false   // allow anonymous feedback
    },

    category: {
        type: String,
        enum: ["Bug", "Feature", "Complaint", "Suggestion", "General"],
        required: true
    },

    message: {
        type: String,
        required: true,
        trim: true
    },

    rating: {
        type: Number,
        min: 1,
        max: 5
    },

    status: {
        type: String,
        enum: ["Submitted", "In Review", "Resolved", "Closed"],
        default: "Submitted"
    },

    isAnonymous: {
        type: Boolean,
        default: false
    },

    adminReply: {
        type: String,
        default: ""
    },

    repliedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Admin",
        default: null
    }

}, {
    timestamps: true   // adds createdAt & updatedAt
});

module.exports = mongoose.model("Feedback", FeedbackSchema);
