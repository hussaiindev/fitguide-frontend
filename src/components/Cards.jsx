// Concept 1: Functional Component
// Concept 2: JSX
// Concept 9: Dynamic Rendering — cards rendered from an array using .map()

function Cards() {
  // Concept 9: Data array — rendered dynamically in JSX
  const features = [
    {
      id: 1,
      title: "Exercise Library",
      text: "Browse 50+ exercises with step-by-step instructions and muscle group filters.",
      icon: "🏋️",
    },
    {
      id: 2,
      title: "Workout Plans",
      text: "Beginner to advanced plans designed to match your fitness goals.",
      icon: "📋",
    },
    {
      id: 3,
      title: "Nutrition Guide",
      text: "Learn about macros, meal timing, and diet tips for gym-goers.",
      icon: "🥗",
    },
  ];

  return (
    <section id="features" className="py-5">
      <div className="container">
        <h2 className="text-center mb-5">What FitGuide Offers</h2>

        <div className="row g-4">
          {/* Concept 9: Dynamic Rendering — .map() generates JSX from data */}
          {features.map((feature) => (
            <div className="col-md-4" key={feature.id}>
              <div className="card h-100 text-center p-3 shadow-sm">
                <div className="card-body">
                  {/* Concept 9: Dynamic values displayed in JSX */}
                  <div className="fs-1 mb-2">{feature.icon}</div>
                  <h5 className="card-title">{feature.title}</h5>
                  <p className="card-text">{feature.text}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Cards;
