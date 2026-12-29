import { useEffect, useState } from "react";
import AddCourseForm from "./components/AddCourseForm";
import CourseCard from "./components/CourseCard";
import "./App.css";

const API = import.meta.env.VITE_API_URL;

function App() {
  const [courses, setCourses] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`${API}/courses`)
      .then((res) => res.json())
      .then((data) => setCourses(data))
      .catch(() => setError("Could not load courses."));
  }, []);

  async function addCourse(course) {
    const res = await fetch(`${API}/courses`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(course),
    });

    if (res.ok) {
      const newCourse = await res.json();
      setCourses([...courses, newCourse]);
    }
  }

  async function removeCourse(id) {
    const res = await fetch(`${API}/courses/${id}`, { method: "DELETE" });

    if (res.ok) {
      setCourses(courses.filter((course) => course._id !== id));
    }
  }

  return (
    <div className="app">
      <h1>Course Management</h1>

      <AddCourseForm onAdd={addCourse} />

      <h2>Courses ({courses.length})</h2>

      {error !== "" && <p className="empty">{error}</p>}

      {error === "" && courses.length === 0 ? (
        <p className="empty">No courses yet. Add the first one above.</p>
      ) : (
        <div className="list">
          {courses.map((course) => (
            <CourseCard
              key={course._id}
              course={course}
              onRemove={removeCourse}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default App;
