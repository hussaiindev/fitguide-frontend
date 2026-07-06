import { useState, useEffect, useContext } from "react";
import { useForm } from "react-hook-form";
import AdminLayout from "./AdminLayout";
import { AlertContext } from "../../context/AlertContext";
import { getPlans, addPlan, deletePlan } from "../../services/authService";

const ManagePlans = () => {
  const [plans, setPlans] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);

  const { register, handleSubmit, reset } = useForm();
  const { showAlert } = useContext(AlertContext);

  useEffect(() => {
    async function fetchPlans() {
      try {
        const response = await getPlans();
        if (response.data.success) {
          setPlans(response.data.plans);
        }
      } catch (error) {
        showAlert("Failed to load plans.", "danger");
        console.error(error);
      } finally {
        setLoading(false);
      }
    }
    fetchPlans();
  }, [showAlert]);

  async function submit(data) {
    try {
      const response = await addPlan(data);
      if (response.data.success) {
        const newPlan = { id: response.data.id, ...data };
        setPlans([...plans, newPlan]);
        setShowForm(false);
        reset();
        showAlert(`"${data.name}" added successfully!`, "success");
      } else {
        showAlert(response.data.message, "danger");
      }
    } catch (error) {
      showAlert("Failed to add plan.", "danger");
      console.error(error);
    }
  }

  const handleDelete = async (plan) => {
    try {
      const response = await deletePlan(plan.id);
      if (response.data.success) {
        setPlans(plans.filter((p) => p.id !== plan.id));
        showAlert(`"${plan.name}" deleted.`, "danger");
      } else {
        showAlert(response.data.message, "danger");
      }
    } catch (error) {
      showAlert("Failed to delete plan.", "danger");
      console.error(error);
    }
  };

  return (
    <AdminLayout>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h4 className="fw-bold mb-0">Manage Plans</h4>
        <button
          className="btn btn-success"
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? "✕ Cancel" : "+ Add Plan"}
        </button>
      </div>

      {showForm && (
        <div className="card p-3 mb-4">
          <h6 className="fw-semibold mb-3">Add New Plan</h6>
          <form onSubmit={handleSubmit(submit)}>
            <div className="row g-3">
              <div className="col-md-4">
                <label className="form-label">Plan Name</label>
                <input
                  className="form-control"
                  placeholder="e.g. Full Body Blast"
                  {...register("name")}
                />
              </div>
              <div className="col-md-4">
                <label className="form-label">Level</label>
                <select className="form-select" {...register("level")}>
                  <option value="Beginner">Beginner</option>
                  <option value="Intermediate">Intermediate</option>
                  <option value="Advanced">Advanced</option>
                </select>
              </div>
              <div className="col-md-4">
                <label className="form-label">Duration</label>
                <input
                  className="form-control"
                  placeholder="e.g. 6 Weeks"
                  {...register("duration")}
                />
              </div>
            </div>
            <button type="submit" className="btn btn-dark mt-3">
              Save Plan
            </button>
          </form>
        </div>
      )}

      <div className="card">
        <div className="card-body p-0">
          <table className="table table-hover table-bordered mb-0">
            <thead className="table-dark">
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>Level</th>
                <th>Duration</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="5" className="text-center py-3">
                    Loading...
                  </td>
                </tr>
              ) : plans.length === 0 ? (
                <tr>
                  <td colSpan="5" className="text-center text-muted py-3">
                    No plans yet.
                  </td>
                </tr>
              ) : (
                plans.map((plan, i) => (
                  <tr key={plan.id}>
                    <td>{i + 1}</td>
                    <td>{plan.name}</td>
                    <td>{plan.level}</td>
                    <td>{plan.duration}</td>
                    <td>
                      <button
                        className="btn btn-sm btn-danger"
                        onClick={() => handleDelete(plan)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
  );
};

export default ManagePlans;

// import { useState } from "react";
// import { useForm } from "react-hook-form";
// import AdminLayout from "./AdminLayout";

// const ManagePlans = () => {
//   const [plans, setPlans] = useState([
//     {
//       id: 1,
//       name: "Beginner Full Body",
//       level: "Beginner",
//       duration: "4 Weeks",
//     },
//     {
//       id: 2,
//       name: "Push Pull Legs",
//       level: "Intermediate",
//       duration: "6 Weeks",
//     },
//     {
//       id: 3,
//       name: "Advanced Strength",
//       level: "Advanced",
//       duration: "8 Weeks",
//     },
//   ]);

//   // useState controls form visibility — react-hook-form handles form data
//   const [showForm, setShowForm] = useState(false);

//   const { register, handleSubmit } = useForm();

//   function submit(data) {
//     const newPlan = { id: plans.length + 1, ...data };
//     setPlans([...plans, newPlan]);
//     setShowForm(false);
//   }

//   const handleDelete = (id) => setPlans(plans.filter((plan) => plan.id !== id));

//   return (
//     <AdminLayout>
//       <div className="d-flex justify-content-between align-items-center mb-4">
//         <h4 className="fw-bold mb-0">Manage Plans</h4>
//         <button
//           className="btn btn-success"
//           onClick={() => setShowForm(!showForm)}
//         >
//           {showForm ? "✕ Cancel" : "+ Add Plan"}
//         </button>
//       </div>

//       {/* Add form — only visible when showForm is true */}
//       {showForm && (
//         <div className="card p-3 mb-4">
//           <h6 className="fw-semibold mb-3">Add New Plan</h6>
//           <form onSubmit={handleSubmit(submit)}>
//             <div className="row g-3">
//               <div className="col-md-4">
//                 <label className="form-label">Plan Name</label>
//                 <input
//                   className="form-control"
//                   placeholder="e.g. Full Body Blast"
//                   {...register("name")}
//                 />
//               </div>
//               <div className="col-md-4">
//                 <label className="form-label">Level</label>
//                 <select className="form-select" {...register("level")}>
//                   <option value="Beginner">Beginner</option>
//                   <option value="Intermediate">Intermediate</option>
//                   <option value="Advanced">Advanced</option>
//                 </select>
//               </div>
//               <div className="col-md-4">
//                 <label className="form-label">Duration</label>
//                 <input
//                   className="form-control"
//                   placeholder="e.g. 6 Weeks"
//                   {...register("duration")}
//                 />
//               </div>
//             </div>
//             <button type="submit" className="btn btn-dark mt-3">
//               Save Plan
//             </button>
//           </form>
//         </div>
//       )}

//       {/* Table */}
//       <div className="card">
//         <div className="card-body p-0">
//           <table className="table table-hover table-bordered mb-0">
//             <thead className="table-dark">
//               <tr>
//                 <th>#</th>
//                 <th>Name</th>
//                 <th>Level</th>
//                 <th>Duration</th>
//                 <th>Actions</th>
//               </tr>
//             </thead>
//             <tbody>
//               {plans.map((plan) => (
//                 <tr key={plan.id}>
//                   <td>{plan.id}</td>
//                   <td>{plan.name}</td>
//                   <td>{plan.level}</td>
//                   <td>{plan.duration}</td>
//                   <td>
//                     <button
//                       className="btn btn-sm btn-danger"
//                       onClick={() => handleDelete(plan.id)}
//                     >
//                       Delete
//                     </button>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </AdminLayout>
//   );
// };

// export default ManagePlans;

// // import { useState } from "react";
// // import AdminLayout from "./AdminLayout";

// // function ManagePlans() {
// //   // Concept 3: useState
// //   const [plans, setPlans] = useState([
// //     {
// //       id: 1,
// //       name: "Beginner Full Body",
// //       level: "Beginner",
// //       duration: "4 Weeks",
// //       badge: "bg-success",
// //     },
// //     {
// //       id: 2,
// //       name: "Push Pull Legs",
// //       level: "Intermediate",
// //       duration: "6 Weeks",
// //       badge: "bg-warning text-dark",
// //     },
// //     {
// //       id: 3,
// //       name: "Advanced Strength",
// //       level: "Advanced",
// //       duration: "8 Weeks",
// //       badge: "bg-danger",
// //     },
// //   ]);

// //   const [planName, setPlanName] = useState("");
// //   const [level, setLevel] = useState("Beginner");
// //   const [duration, setDuration] = useState("");
// //   const [showForm, setShowForm] = useState(false);

// //   // Concept 5: Event Handling
// //   const handleAdd = () => {
// //     if (!planName || !duration) {
// //       alert("Please fill in Plan Name and Duration.");
// //       return;
// //     }
// //     const badgeMap = {
// //       Beginner: "bg-success",
// //       Intermediate: "bg-warning text-dark",
// //       Advanced: "bg-danger",
// //     };
// //     setPlans([
// //       ...plans,
// //       {
// //         id: Date.now(),
// //         name: planName,
// //         level,
// //         duration,
// //         badge: badgeMap[level],
// //       },
// //     ]);
// //     setPlanName("");
// //     setDuration("");
// //     setLevel("Beginner");
// //     setShowForm(false);
// //   };

// //   const handleDelete = (id) => {
// //     setPlans(plans.filter((p) => p.id !== id));
// //   };

// //   return (
// //     <AdminLayout>
// //       <div className="d-flex justify-content-between align-items-center mb-4">
// //         <h4 className="fw-bold mb-0">Manage Workout Plans</h4>
// //         <button
// //           className="btn btn-success"
// //           onClick={() => setShowForm(!showForm)}
// //         >
// //           {showForm ? "✕ Cancel" : "+ Add New Plan"}
// //         </button>
// //       </div>

// //       {/* Concept 9: conditional rendering */}
// //       {showForm && (
// //         <div className="card mb-4 p-3">
// //           <h6 className="fw-bold mb-3">New Plan</h6>
// //           <div className="row g-2">
// //             <div className="col-md-4">
// //               <input
// //                 className="form-control"
// //                 placeholder="Plan Name"
// //                 value={planName}
// //                 onChange={(e) => setPlanName(e.target.value)}
// //               />
// //             </div>
// //             <div className="col-md-3">
// //               <select
// //                 className="form-select"
// //                 value={level}
// //                 onChange={(e) => setLevel(e.target.value)}
// //               >
// //                 <option>Beginner</option>
// //                 <option>Intermediate</option>
// //                 <option>Advanced</option>
// //               </select>
// //             </div>
// //             <div className="col-md-3">
// //               <input
// //                 className="form-control"
// //                 placeholder="Duration (e.g. 4 Weeks)"
// //                 value={duration}
// //                 onChange={(e) => setDuration(e.target.value)}
// //               />
// //             </div>
// //             <div className="col-md-2">
// //               <button className="btn btn-primary w-100" onClick={handleAdd}>
// //                 Add
// //               </button>
// //             </div>
// //           </div>
// //         </div>
// //       )}

// //       <div className="card">
// //         <div className="card-body p-0">
// //           <table className="table table-hover table-bordered mb-0">
// //             <thead className="table-dark">
// //               <tr>
// //                 <th>#</th>
// //                 <th>Plan Name</th>
// //                 <th>Level</th>
// //                 <th>Duration</th>
// //                 <th>Actions</th>
// //               </tr>
// //             </thead>
// //             <tbody>
// //               {/* Concept 9: dynamic rows */}
// //               {plans.map((plan, i) => (
// //                 <tr key={plan.id}>
// //                   <td>{i + 1}</td>
// //                   <td>{plan.name}</td>
// //                   <td>{plan.level}</td>
// //                   <td>
// //                     <span className={`badge ${plan.badge}`}>
// //                       {plan.duration}
// //                     </span>
// //                   </td>
// //                   <td>
// //                     <button className="btn btn-sm btn-warning me-2">
// //                       Edit
// //                     </button>
// //                     <button
// //                       className="btn btn-sm btn-danger"
// //                       onClick={() => handleDelete(plan.id)}
// //                     >
// //                       Delete
// //                     </button>
// //                   </td>
// //                 </tr>
// //               ))}
// //             </tbody>
// //           </table>
// //         </div>
// //       </div>
// //     </AdminLayout>
// //   );
// // }

// // export default ManagePlans;
