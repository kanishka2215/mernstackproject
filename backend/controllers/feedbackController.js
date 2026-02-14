const Feedback = require("../models/feedback");


exports.submitFeedback = async (req, res) => {
    try {
        const {
            customerId,
            category,
            message,
            rating,
            isAnonymous
        } = req.body;

        // basic validation
        if (!category || !message) {
            return res.status(400).json({
                success: false,
                message: "Category and message are required"
            });
        }

        const feedback = await Feedback.create({
            customerId: isAnonymous ? null : customerId,
            category,
            message,
            rating,
            isAnonymous
        });

        res.status(201).json({
            success: true,
            message: "Feedback submitted successfully",
            data: feedback
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Error submitting feedback",
            error: error.message
        });
    }
};


exports.getAllFeedback = async (req, res) => {
    try {
        const feedbackList = await Feedback.find()
            .populate("customerId", "name email")
            .populate("repliedBy", "name email")
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: feedbackList.length,
            data: feedbackList
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Error fetching feedback",
            error: error.message
        });
    }
};


exports.getMyFeedback = async (req, res) => {
    try {
        const customerId = req.user.id; // from auth middleware

        const feedback = await Feedback.find({ customerId })
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            data: feedback
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Error fetching customer feedback",
            error: error.message
        });
    }
};


exports.replyToFeedback = async (req, res) => {
    try {
        const { reply, status } = req.body;
        const feedbackId = req.params.id;

        const feedback = await Feedback.findById(feedbackId);

        if (!feedback) {
            return res.status(404).json({
                success: false,
                message: "Feedback not found"
            });
        }

        feedback.adminReply = reply;
        feedback.status = status || "Resolved";
        feedback.repliedBy = req.user.id; // admin id

        await feedback.save();

        res.status(200).json({
            success: true,
            message: "Reply sent successfully",
            data: feedback
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Error replying to feedback",
            error: error.message
        });
    }
};


exports.deleteFeedback = async (req, res) => {
    try {
        const feedback = await Feedback.findById(req.params.id);

        if (!feedback) {
            return res.status(404).json({
                success: false,
                message: "Feedback not found"
            });
        }

        await feedback.deleteOne();

        res.status(200).json({
            success: true,
            message: "Feedback deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Error deleting feedback",
            error: error.message
        });
    }
};
