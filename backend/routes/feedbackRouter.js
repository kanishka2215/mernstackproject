const express = require("express");
const router = express.Router();
const feedbackController = require("../controllers/feedbackController");

// customer
router.post("/feedback", feedbackController.submitFeedback);
router.get("/feedback/my", feedbackController.getMyFeedback);

// admin
router.get("/admin/feedback", feedbackController.getAllFeedback);
router.put("/admin/feedback/:id/reply", feedbackController.replyToFeedback);
router.delete("/admin/feedback/:id", feedbackController.deleteFeedback);

module.exports = router;
