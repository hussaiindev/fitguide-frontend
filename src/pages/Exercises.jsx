import { useState, useContext } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { DataContext } from "../context/DataContext";

const Exercises = () => {
  const { exercises, loading } = useContext(DataContext);
  const [levelFilter, setLevelFilter] = useState("All");

  const filteredExercises =
    levelFilter === "All"
      ? exercises
      : exercises.filter((ex) => ex.level === levelFilter);

  return (
    <>
      <Navbar />
      <div className="container py-5" style={{ minHeight: "70vh" }}>
        <div className="text-center mb-5">
          <span className="section-tag">Exercise Library</span>
          <h2 className="section-title">Browse All Exercises</h2>
        </div>

        <div className="d-flex justify-content-center mb-4">
          <select
            className="form-select"
            style={{ maxWidth: "220px" }}
            value={levelFilter}
            onChange={(e) => setLevelFilter(e.target.value)}
          >
            <option value="All">All Levels</option>
            <option value="Beginner">Beginner</option>
            <option value="Intermediate">Intermediate</option>
            <option value="Advanced">Advanced</option>
          </select>
        </div>

        {loading ? (
          <p className="text-center text-muted">Loading exercises...</p>
        ) : filteredExercises.length === 0 ? (
          <p className="text-center text-muted">No exercises found.</p>
        ) : (
          <div className="row g-4">
            {filteredExercises.map((ex) => (
              <div className="col-md-4" key={ex.id}>
                <div className="feature-card h-100">
                  <h5>{ex.name}</h5>
                  <p className="mb-1">
                    <strong>Muscle:</strong> {ex.muscle}
                  </p>
                  <p className="mb-0">
                    <strong>Level:</strong> {ex.level}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      <Footer />
    </>
  );
};

export default Exercises;
