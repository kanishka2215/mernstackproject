import React, { useState } from "react";

export default function Feedback() {
  const [category, setCategory] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Feedback submitted!");
  };

  return (
    <div style={{ padding: "40px", maxWidth: "500px", margin: "auto" }}>
      <h2>Submit Feedback</h2>

      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: "15px" }}>
          <label>Category</label><br />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            required
          >
            <option value="">Select</option>
            <option value="Bug">Bug</option>
            <option value="Feature">Feature</option>
            <option value="Complaint">Complaint</option>
            <option value="Suggestion">Suggestion</option>
          </select>
        </div>

        <div style={{ marginBottom: "15px" }}>
          <label>Message</label><br />
          <textarea
            rows="4"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
          />
        </div>

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}
