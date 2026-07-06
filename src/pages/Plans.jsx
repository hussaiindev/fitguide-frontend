import { useContext } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { AuthContext } from "../context/AuthContext";
import { DataContext } from "../context/DataContext";

const levelClassMap = {
  Beginner: "level-beginner",
  Intermediate: "level-intermediate",
  Advanced: "level-advanced",
};

const Plans = () => {
  const { user } = useContext(AuthContext);
  const { plans, loading } = useContext(DataContext);

  return (
    <>
      <Navbar />
      <section className="levels-section" style={{ minHeight: "70vh" }}>
        <div className="container">
          <div className="text-center mb-5">
            <span className="section-tag">Training Programs</span>
            <h2 className="section-title">All Workout Plans</h2>
          </div>

          {loading ? (
            <p className="text-center text-muted">Loading plans...</p>
          ) : plans.length === 0 ? (
            <p className="text-center text-muted">No plans available yet.</p>
          ) : (
            <div className="row g-4">
              {plans.map((plan) => (
                <div className="col-md-4" key={plan.id}>
                  <div
                    className={`level-card ${levelClassMap[plan.level] || "level-beginner"}`}
                  >
                    <div className="level-card-inner">
                      <span className="level-badge">{plan.level}</span>
                      <h4>{plan.name}</h4>
                      <p>{plan.duration} program.</p>

                      {user ? (
                        <Link to="/profile" className="btn-level">
                          Manage in Profile
                        </Link>
                      ) : (
                        <Link to="/register" className="btn-level">
                          Sign Up to Select
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
      <Footer />
    </>
  );
};

export default Plans;
