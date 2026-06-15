import Navbar from "../components/Navbar";

function Home() {
  return (
    <div>
      <Navbar />

      <div style={{ padding: "30px" }}>
        <h1>Welcome to College Helpdesk Portal</h1>

        <p>
          A centralized platform for students to get answers to
          academic and administrative queries.
        </p>

        <h2>Services Available</h2>

        <div>
          <ul>
            <li>Academic Information</li>
            <li>Fee Details</li>
            <li>Attendance Queries</li>
            <li>Placement Support</li>
            <li>Examination Information</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Home;