import { useState, useEffect, useContext, Fragment } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Footer from "../components/Footer";
import { DataContext } from "../context/DataContext";
import { getStats } from "../services/authService";
import "./Home.css";

// Static marketing content — never changes, so plain consts, not useState
const features = [
  {
    id: 1,
    icon: "🏋️",
    title: "Exercise Library",
    text: "Browse 50+ exercises with step-by-step instructions, video cues, and muscle group filters.",
  },
  {
    id: 2,
    icon: "📋",
    title: "Workout Plans",
    text: "Structured beginner-to-advanced programs built around your schedule and fitness goals.",
  },
  {
    id: 3,
    icon: "🥗",
    title: "Nutrition Guide",
    text: "Understand macros, meal timing, and diet strategies designed specifically for gym-goers.",
  },
  {
    id: 4,
    icon: "📊",
    title: "Progress Tracking",
    text: "Log your workouts and watch your strength, endurance, and body metrics improve over time.",
  },
  {
    id: 5,
    icon: "🎯",
    title: "Goal Setting",
    text: "Define clear targets — weight loss, muscle gain, or endurance — and follow a plan that fits.",
  },
  {
    id: 6,
    icon: "💬",
    title: "Expert Support",
    text: "Send questions directly to our team and get guidance tailored to your current level.",
  },
];

const steps = [
  {
    num: "01",
    icon: "📝",
    title: "Create Your Account",
    text: "Sign up in seconds and tell us your fitness level and goal.",
  },
  {
    num: "02",
    icon: "🗺️",
    title: "Pick Your Plan",
    text: "Choose from beginner, intermediate, or advanced workout plans.",
  },
  {
    num: "03",
    icon: "🔥",
    title: "Start Training",
    text: "Follow guided exercises, track your progress, and hit your targets.",
  },
];

const levelClassMap = {
  Beginner: "level-beginner",
  Intermediate: "level-intermediate",
  Advanced: "level-advanced",
};

function Home() {
  const { plans } = useContext(DataContext);

  // Starts with placeholders, replaced once stats.php responds
  const [stats, setStats] = useState([
    { number: "—", label: "Exercises" },
    { number: "—", label: "Active Users" },
    { number: "—", label: "Workout Plans" },
    { number: "98%", label: "Success Rate" }, // no DB equivalent — a fixed highlight stat
  ]);

  useEffect(() => {
    async function fetchStats() {
      try {
        const response = await getStats();
        if (response.data.success) {
          setStats([
            { number: `${response.data.exercises}+`, label: "Exercises" },
            { number: response.data.users, label: "Active Users" },
            { number: response.data.plans, label: "Workout Plans" },
            { number: "98%", label: "Success Rate" },
          ]);
        }
      } catch (error) {
        console.error("Failed to load stats:", error);
      }
    }
    fetchStats();
  }, []);

  return (
    <>
      <Navbar />
      <Hero />

      {/* Stats Strip — now real counts from stats.php */}
      <section className="stats-strip">
        <div className="container">
          <div className="row">
            {stats.map((s, i) => (
              <div className="col-6 col-md-3" key={i}>
                <div className="stat-item">
                  <span className="stat-number">{s.number}</span>
                  <span className="stat-label">{s.label}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section — stays static */}
      <section id="features" className="features-section">
        <div className="container">
          <div className="text-center mb-5">
            <span className="section-tag">What We Offer</span>
            <h2 className="section-title">
              Everything You Need
              <br />
              to Reach Your Goals
            </h2>
          </div>

          <div className="row g-4">
            {features.map((f) => (
              <div className="col-md-6 col-lg-4" key={f.id}>
                <div className="feature-card">
                  <div className="feature-icon">{f.icon}</div>
                  <h5>{f.title}</h5>
                  <p>{f.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works — static, Fragment key bug fixed */}
      <section className="how-section">
        <div className="container">
          <div className="text-center mb-5">
            <span className="section-tag">Simple Process</span>
            <h2 className="section-title light">How FitGuide Works</h2>
          </div>

          <div className="row align-items-start g-0">
            {steps.map((step, i) => (
              <Fragment key={step.num}>
                <div className="col-md-3">
                  <div className="step-card">
                    <span className="step-number">{step.num}</span>
                    <span className="step-icon">{step.icon}</span>
                    <h5>{step.title}</h5>
                    <p>{step.text}</p>
                  </div>
                </div>
                {i < steps.length - 1 && (
                  <div className="col-md-1 d-none d-md-flex step-divider">
                    →
                  </div>
                )}
              </Fragment>
            ))}
          </div>
        </div>
      </section>

      {/* Workout Levels — now real plans from DataContext */}
      <section id="levels" className="levels-section">
        <div className="container">
          <div className="text-center mb-5">
            <span className="section-tag">Training Programs</span>
            <h2 className="section-title">Choose Your Level</h2>
          </div>

          {plans.length === 0 ? (
            <p className="text-center text-muted">Plans coming soon.</p>
          ) : (
            <div className="row g-4">
              {plans.slice(0, 3).map((plan) => (
                <div className="col-md-4" key={plan.id}>
                  <div
                    className={`level-card ${levelClassMap[plan.level] || "level-beginner"}`}
                  >
                    <div className="level-card-inner">
                      <span className="level-badge">{plan.level}</span>
                      <h4>{plan.name}</h4>
                      <p>
                        {plan.duration} program — built to match your{" "}
                        {plan.level.toLowerCase()} fitness level.
                      </p>
                      <Link to="/plans" className="btn-level">
                        View Plan
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA — stays static */}
      <section id="cta" className="cta-section">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-7">
              <h2>
                Ready to <span>Transform</span>
                <br />
                Your Body?
              </h2>
              <p>
                Join over 1,200 members who are already training smarter with
                FitGuide. It's free to start — no credit card required.
              </p>
              <div className="d-flex gap-3 flex-wrap">
                <Link to="/register" className="btn-hero-primary">
                  Create Free Account
                </Link>
                <Link to="/login" className="btn-hero-outline">
                  I Already Have an Account
                </Link>
              </div>
            </div>
            <div className="col-lg-5 d-none d-lg-flex justify-content-end">
              <div
                style={{
                  fontSize: "8rem",
                  opacity: 0.08,
                  fontFamily: "'Oswald', sans-serif",
                  fontWeight: 700,
                  color: "white",
                  userSelect: "none",
                  lineHeight: 1,
                }}
              >
                💪
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default Home;
