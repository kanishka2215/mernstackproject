import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <>
      {/* HERO SECTION */}
      <section className="bg-dark text-white text-center py-5">
        <div className="container">
          <h1 className="display-3 fw-bold">Feedback Portal</h1>
          <p className="lead mt-3">
            Your Voice Matters — Help Us Improve
          </p>
          <p className="mt-3">
            Share your feedback, suggestions, or concerns easily through our
            centralized platform and help drive meaningful improvements.
          </p>
          <div className="mt-4">
            <button
              className="btn btn-warning btn-lg me-3"
              onClick={() => navigate("/feedback")}
            >
              📝 Submit Feedback
            </button>
            <button className="btn btn-outline-light btn-lg">
              📊 View Dashboard
            </button>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="container my-5">
        <div className="text-center mb-5">
          <h2 className="fw-bold">Key Features</h2>
          <p className="text-muted">
            Designed to collect, manage, and act on feedback efficiently.
          </p>
        </div>

        <div className="row g-4">
          <div className="col-md-4">
            <div className="card shadow border-0 p-4 h-100">
              <h4>📝 Easy Feedback Submission</h4>
              <p>
                Submit feedback quickly using a simple and user-friendly form.
              </p>
              <ul>
                <li>Anonymous submissions</li>
                <li>Category-based feedback</li>
                <li>Quick form completion</li>
              </ul>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow border-0 p-4 h-100">
              <h4>🔐 Secure & Private</h4>
              <p>
                Your feedback is protected with strict privacy and security
                measures.
              </p>
              <ul>
                <li>Confidential data handling</li>
                <li>Role-based access</li>
                <li>Secure storage</li>
              </ul>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow border-0 p-4 h-100">
              <h4>📊 Insightful Analytics</h4>
              <p>
                Administrators can analyze feedback trends to improve services.
              </p>
              <ul>
                <li>Feedback status tracking</li>
                <li>Resolved vs pending insights</li>
                <li>Performance reports</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* WHY FEEDBACK PORTAL */}
      <section className="bg-light py-5">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-6">
              <h2 className="fw-bold">Why Feedback Portal?</h2>
              <p className="mt-3">
                Continuous improvement starts with listening. Our platform
                ensures that feedback is collected transparently and addressed
                effectively.
              </p>
              <p>
                By analyzing user feedback, organizations can identify gaps,
                improve services, and build stronger trust with users.
              </p>
            </div>
            <div className="col-md-6 text-center">
              <div className="p-4 bg-dark text-white rounded shadow">
                <h3>🗂️ 300+ Feedback Received</h3>
                <h3>✅ 180+ Issues Resolved</h3>
                <h3>👥 500+ Active Users</h3>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
