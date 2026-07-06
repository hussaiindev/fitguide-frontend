import { useState, useContext } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { DataContext } from "../context/DataContext";

const Nutrition = () => {
  const { nutrition, loading } = useContext(DataContext);
  const [categoryFilter, setCategoryFilter] = useState("All");

  const filteredMeals =
    categoryFilter === "All"
      ? nutrition
      : nutrition.filter((meal) => meal.category === categoryFilter);

  return (
    <>
      <Navbar />
      <div className="container py-5" style={{ minHeight: "70vh" }}>
        <div className="text-center mb-5">
          <span className="section-tag">Nutrition Guide</span>
          <h2 className="section-title">Meals & Macros</h2>
        </div>

        <div className="d-flex justify-content-center mb-4">
          <select
            className="form-select"
            style={{ maxWidth: "220px" }}
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
          >
            <option value="All">All Categories</option>
            <option value="Breakfast">Breakfast</option>
            <option value="Lunch">Lunch</option>
            <option value="Dinner">Dinner</option>
            <option value="Snack">Snack</option>
          </select>
        </div>

        {loading ? (
          <p className="text-center text-muted">Loading meals...</p>
        ) : filteredMeals.length === 0 ? (
          <p className="text-center text-muted">No meals found.</p>
        ) : (
          <div className="row g-4">
            {filteredMeals.map((meal) => (
              <div className="col-md-4" key={meal.id}>
                <div className="feature-card h-100">
                  <h5>{meal.name}</h5>
                  <p className="mb-1">
                    <strong>Category:</strong> {meal.category}
                  </p>
                  <p className="mb-0">
                    <strong>Calories:</strong> {meal.calories} kcal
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

export default Nutrition;
