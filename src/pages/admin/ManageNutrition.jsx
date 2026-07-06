import { useState, useEffect, useContext } from "react";
import { useForm } from "react-hook-form";
import AdminLayout from "./AdminLayout";
import { AlertContext } from "../../context/AlertContext";
import {
  getNutrition,
  addNutrition,
  deleteNutrition,
} from "../../services/authService";

const ManageNutrition = () => {
  const [meals, setMeals] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);

  const { register, handleSubmit, reset } = useForm();
  const { showAlert } = useContext(AlertContext);

  useEffect(() => {
    async function fetchNutrition() {
      try {
        const response = await getNutrition();
        if (response.data.success) {
          setMeals(response.data.nutrition);
        }
      } catch (error) {
        showAlert("Failed to load meals.", "danger");
        console.error(error);
      } finally {
        setLoading(false);
      }
    }
    fetchNutrition();
  }, [showAlert]);

  async function submit(data) {
    try {
      const response = await addNutrition(data);
      if (response.data.success) {
        const newMeal = { id: response.data.id, ...data };
        setMeals([...meals, newMeal]);
        setShowForm(false);
        reset();
        showAlert(`"${data.name}" added successfully!`, "success");
      } else {
        showAlert(response.data.message, "danger");
      }
    } catch (error) {
      showAlert("Failed to add meal.", "danger");
      console.error(error);
    }
  }

  const handleDelete = async (meal) => {
    try {
      const response = await deleteNutrition(meal.id);
      if (response.data.success) {
        setMeals(meals.filter((m) => m.id !== meal.id));
        showAlert(`"${meal.name}" deleted.`, "danger");
      } else {
        showAlert(response.data.message, "danger");
      }
    } catch (error) {
      showAlert("Failed to delete meal.", "danger");
      console.error(error);
    }
  };

  return (
    <AdminLayout>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h4 className="fw-bold mb-0">Manage Nutrition</h4>
        <button
          className="btn btn-success"
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? "✕ Cancel" : "+ Add Meal"}
        </button>
      </div>

      {showForm && (
        <div className="card p-3 mb-4">
          <h6 className="fw-semibold mb-3">Add New Meal</h6>
          <form onSubmit={handleSubmit(submit)}>
            <div className="row g-3">
              <div className="col-md-4">
                <label className="form-label">Meal Name</label>
                <input
                  className="form-control"
                  placeholder="e.g. Grilled Salmon"
                  {...register("name")}
                />
              </div>
              <div className="col-md-4">
                <label className="form-label">Category</label>
                <select className="form-select" {...register("category")}>
                  <option value="Breakfast">Breakfast</option>
                  <option value="Lunch">Lunch</option>
                  <option value="Dinner">Dinner</option>
                  <option value="Snack">Snack</option>
                </select>
              </div>
              <div className="col-md-4">
                <label className="form-label">Calories (kcal)</label>
                <input
                  className="form-control"
                  placeholder="e.g. 400"
                  {...register("calories")}
                />
              </div>
            </div>
            <button type="submit" className="btn btn-dark mt-3">
              Save Meal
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
                <th>Meal Name</th>
                <th>Category</th>
                <th>Calories</th>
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
              ) : meals.length === 0 ? (
                <tr>
                  <td colSpan="5" className="text-center text-muted py-3">
                    No meals yet.
                  </td>
                </tr>
              ) : (
                meals.map((meal, i) => (
                  <tr key={meal.id}>
                    <td>{i + 1}</td>
                    <td>{meal.name}</td>
                    <td>{meal.category}</td>
                    <td>{meal.calories} kcal</td>
                    <td>
                      <button
                        className="btn btn-sm btn-danger"
                        onClick={() => handleDelete(meal)}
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

export default ManageNutrition;

// import { useState } from "react";
// import { useForm } from "react-hook-form";
// import AdminLayout from "./AdminLayout";

// const ManageNutrition = () => {
//   const [meals, setMeals] = useState([
//     {
//       id: 1,
//       name: "Grilled Chicken Salad",
//       category: "Lunch",
//       calories: "350",
//     },
//     {
//       id: 2,
//       name: "Oatmeal with Fruits",
//       category: "Breakfast",
//       calories: "250",
//     },
//     { id: 3, name: "Protein Shake", category: "Snack", calories: "180" },
//   ]);

//   // useState controls form visibility — react-hook-form handles form data
//   const [showForm, setShowForm] = useState(false);

//   const { register, handleSubmit } = useForm();

//   // submit receives clean data object from react-hook-form
//   function submit(data) {
//     const newMeal = { id: meals.length + 1, ...data };
//     setMeals([...meals, newMeal]);
//     setShowForm(false);
//   }

//   const handleDelete = (id) => setMeals(meals.filter((meal) => meal.id !== id));

//   return (
//     <AdminLayout>
//       <div className="d-flex justify-content-between align-items-center mb-4">
//         <h4 className="fw-bold mb-0">Manage Nutrition</h4>
//         <button
//           className="btn btn-success"
//           onClick={() => setShowForm(!showForm)}
//         >
//           {showForm ? "✕ Cancel" : "+ Add Meal"}
//         </button>
//       </div>

//       {/* Add form — only visible when showForm is true */}
//       {showForm && (
//         <div className="card p-3 mb-4">
//           <h6 className="fw-semibold mb-3">Add New Meal</h6>
//           <form onSubmit={handleSubmit(submit)}>
//             <div className="row g-3">
//               <div className="col-md-4">
//                 <label className="form-label">Meal Name</label>
//                 <input
//                   className="form-control"
//                   placeholder="e.g. Grilled Salmon"
//                   {...register("name")}
//                 />
//               </div>
//               <div className="col-md-4">
//                 <label className="form-label">Category</label>
//                 <select className="form-select" {...register("category")}>
//                   <option value="Breakfast">Breakfast</option>
//                   <option value="Lunch">Lunch</option>
//                   <option value="Dinner">Dinner</option>
//                   <option value="Snack">Snack</option>
//                 </select>
//               </div>
//               <div className="col-md-4">
//                 <label className="form-label">Calories (kcal)</label>
//                 <input
//                   className="form-control"
//                   placeholder="e.g. 400"
//                   {...register("calories")}
//                 />
//               </div>
//             </div>
//             <button type="submit" className="btn btn-dark mt-3">
//               Save Meal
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
//                 <th>Meal Name</th>
//                 <th>Category</th>
//                 <th>Calories</th>
//                 <th>Actions</th>
//               </tr>
//             </thead>
//             <tbody>
//               {meals.map((meal) => (
//                 <tr key={meal.id}>
//                   <td>{meal.id}</td>
//                   <td>{meal.name}</td>
//                   <td>{meal.category}</td>
//                   <td>{meal.calories} kcal</td>
//                   <td>
//                     <button
//                       className="btn btn-sm btn-danger"
//                       onClick={() => handleDelete(meal.id)}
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

// export default ManageNutrition;

// // import { useState } from "react";
// // import AdminLayout from "./AdminLayout";

// // const ManageNutrition = () => {
// //   const [meals, setMeals] = useState([
// //     {
// //       id: 1,
// //       name: "Grilled Chicken Salad",
// //       category: "Lunch",
// //       calories: "350 kcal",
// //       badge: "bg-success",
// //     },
// //     {
// //       id: 2,
// //       name: "Oatmeal with Fruits",
// //       category: "Breakfast",
// //       calories: "250 kcal",
// //       badge: "bg-warning text-dark",
// //     },
// //     {
// //       id: 3,
// //       name: "Protein Shake",
// //       category: "Snack",
// //       calories: "180 kcal",
// //       badge: "bg-danger",
// //     },
// //   ]);

// //   const [mealName, setMealName] = useState("");
// //   const [category, setCategory] = useState("Breakfast");
// //   const [calories, setCalories] = useState("");
// //   const [showForm, setShowForm] = useState(false);

// //   const handleAdd = () => {
// //     if (!mealName || !calories) {
// //       alert("Please fill in Meal Name and Calories.");
// //       return;
// //     }
// //     const badgeMap = {
// //       Breakfast: "bg-warning text-dark",
// //       Lunch: "bg-success",
// //       Dinner: "bg-primary",
// //       Snack: "bg-danger",
// //     };
// //     setMeals([
// //       ...meals,
// //       {
// //         id: Date.now(),
// //         name: mealName,
// //         category,
// //         calories: `${calories} kcal`,
// //         badge: badgeMap[category] || "bg-secondary",
// //       },
// //     ]);
// //     setMealName("");
// //     setCalories("");
// //     setShowForm(false);
// //   };

// //   const handleDelete = (id) => {
// //     setMeals(meals.filter((m) => m.id !== id));
// //   };

// //   return (
// //     <AdminLayout>
// //       <div className="d-flex justify-content-between align-items-center mb-4">
// //         <h4 className="fw-bold mb-0">Manage Nutrition</h4>
// //         <button
// //           className="btn btn-success"
// //           onClick={() => setShowForm(!showForm)}
// //         >
// //           {showForm ? "✕ Cancel" : "+ Add New Meal"}
// //         </button>
// //       </div>

// //       {showForm && (
// //         <div className="card mb-4 p-3">
// //           <h6 className="fw-bold mb-3">New Meal</h6>
// //           <div className="row g-2">
// //             <div className="col-md-4">
// //               <input
// //                 className="form-control"
// //                 placeholder="Meal Name"
// //                 value={mealName}
// //                 onChange={(e) => setMealName(e.target.value)}
// //               />
// //             </div>
// //             <div className="col-md-3">
// //               <select
// //                 className="form-select"
// //                 value={category}
// //                 onChange={(e) => setCategory(e.target.value)}
// //               >
// //                 <option>Breakfast</option>
// //                 <option>Lunch</option>
// //                 <option>Dinner</option>
// //                 <option>Snack</option>
// //               </select>
// //             </div>
// //             <div className="col-md-3">
// //               <input
// //                 className="form-control"
// //                 placeholder="Calories (e.g. 350)"
// //                 value={calories}
// //                 onChange={(e) => setCalories(e.target.value)}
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
// //                 <th>Meal Name</th>
// //                 <th>Category</th>
// //                 <th>Calories</th>
// //                 <th>Actions</th>
// //               </tr>
// //             </thead>
// //             <tbody>
// //               {meals.map((meal, i) => (
// //                 <tr key={meal.id}>
// //                   <td>{i + 1}</td>
// //                   <td>{meal.name}</td>
// //                   <td>{meal.category}</td>
// //                   <td>
// //                     <span className={`badge ${meal.badge}`}>
// //                       {meal.calories}
// //                     </span>
// //                   </td>
// //                   <td>
// //                     <button className="btn btn-sm btn-warning me-2">
// //                       Edit
// //                     </button>
// //                     <button
// //                       className="btn btn-sm btn-danger"
// //                       onClick={() => handleDelete(meal.id)}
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
// // };

// // export default ManageNutrition;
