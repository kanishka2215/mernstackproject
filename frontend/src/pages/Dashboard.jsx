export default function Dashboard() {
  return (
    <div className="container my-5">
      <h2 className="text-center fw-bold mb-4">Feedback Dashboard</h2>

      <div className="row g-4 text-center">
        
        <div className="col-md-3">
          <div className="card bg-primary text-white p-3 shadow">
            <h5>Total Feedback</h5>
            <h2>320</h2>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card bg-success text-white p-3 shadow">
            <h5>Resolved</h5>
            <h2>180</h2>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card bg-danger text-white p-3 shadow">
            <h5>Pending</h5>
            <h2>140</h2>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card bg-warning text-dark p-3 shadow">
            <h5>New Today</h5>
            <h2>25</h2>
          </div>
        </div>

      </div>
    </div>
  );
}
