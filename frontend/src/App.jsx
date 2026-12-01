import { useEffect, useState } from "react";
import "./App.css";
import Auth from "./Auth";

function App() {
  const [message, setMessage] = useState("");
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [showAuth, setShowAuth] = useState(true);

  const [courses, setCourses] = useState([
    {
      id: 1,
      name: "Full Stack Web Development",
      instructor: "John David",
      progress: 75,
      status: "In Progress",
    },
    {
      id: 2,
      name: "Python Programming",
      instructor: "Priya Kumar",
      progress: 60,
      status: "In Progress",
    },
    {
      id: 3,
      name: "Database Management",
      instructor: "Arun Kumar",
      progress: 100,
      status: "Completed",
    },
    {
      id: 4,
      name: "Digital Marketing",
      instructor: "Meena Raj",
      progress: 40,
      status: "In Progress",
    },
  ]);

  
  useEffect(() => {
    fetch("http://localhost:5000/")
      .then((response) => response.json())
      .then((data) => setMessage(data.message))
      .catch(() => setMessage("Backend connection pending"));
  }, []);

  return (
    <div className="app">
    {showAuth && <Auth />}

      <header className="navbar">
        <div className="logo">Student Course Dashboard</div>

        <nav>
          <a href="#dashboard">Dashboard</a>
          <a href="#courses">Courses</a>
          <a href="#progress">Progress</a>
        </nav>
      </header>

      <main className="container">
        {selectedCourse && (
  <section className="course-details">
    <h2>{selectedCourse.name}</h2>
    <p><strong>Instructor:</strong> {selectedCourse.instructor}</p>
    <p><strong>Status:</strong> {selectedCourse.status}</p>
    <p><strong>Progress:</strong> {selectedCourse.progress}%</p>

    <button onClick={() => setSelectedCourse(null)}>
      Back to Courses
    </button>
  </section>
)}
        <section className="welcome" id="dashboard">
          <div>
            <p className="small-title">STUDENT PORTAL</p>
            <h1>Welcome back, Student 👋</h1>
            <p>
              Track your courses, learning progress and completed activities
              from one place.
            </p>
          </div>

          <div className="api-status">
            <span className="status-dot"></span>
            {message || "Checking server..."}
          </div>
        </section>

        <section className="stats">
          <div className="stat-card">
            <h3>{courses.length}</h3>
            <p>Total Courses</p>
          </div>

          <div className="stat-card">
            <h3>
              {courses.filter((course) => course.status === "In Progress").length}
            </h3>
            <p>Courses In Progress</p>
          </div>

          <div className="stat-card">
            <h3>
              {courses.filter((course) => course.status === "Completed").length}
            </h3>
            <p>Completed</p>
          </div>

          <div className="stat-card">
            <h3>72%</h3>
            <p>Overall Progress</p>
          </div>
        </section>

        <section className="courses-section" id="courses">
          <div className="section-heading">
            <div>
              <h2>My Courses</h2>
              <p>Continue learning and improve your skills.</p>
            </div>
          </div>

          <div className="course-grid">
            {courses.map((course) => (
              <div className="course-card" key={course.id}>
                <div className="course-top">
                  <span className="course-icon">📚</span>
                  <span
                    className={
                      course.status === "Completed"
                        ? "badge completed"
                        : "badge"
                    }
                  >
                    {course.status}
                  </span>
                </div>

                <h3>{course.name}</h3>
                <p className="instructor">
                  Instructor: {course.instructor}
                </p>

                <div className="progress-info">
                  <span>Progress</span>
                  <strong>{course.progress}%</strong>
                </div>

                <div className="progress-bar">
                  <div
                    className="progress-fill"
                    style={{ width: `${course.progress}%` }}
                  ></div>
                </div>
<button
  onClick={() => {
    setSelectedCourse(course);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }}
>
  {course.status === "Completed"
    ? "View Course"
    : "Continue Learning"}
</button>
 
    
 </div>
            ))}
          </div>
        </section>

        <section className="progress-section" id="progress">
          <h2>Learning Progress</h2>

          <div className="progress-box">
            <div>
              <h3>Overall Course Completion</h3>
              <p>Keep going! You're making good progress.</p>
            </div>

            <div className="big-progress">
              <span>72%</span>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <p>© 2026 Student Course Dashboard</p>
      </footer>
    </div>
  );
}

export default App;