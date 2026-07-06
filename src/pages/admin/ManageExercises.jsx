import { useState, useEffect, useContext } from "react";
import { useForm } from "react-hook-form";
import AdminLayout from "./AdminLayout";
import { AlertContext } from "../../context/AlertContext";
import {
  getExercises,
  addExercise,
  deleteExercise,
} from "../../services/authService";

const ManageExercises = () => {
  const [exercises, setExercises] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);

  const { register, handleSubmit, reset } = useForm();
  const { showAlert } = useContext(AlertContext);

  // Concept 12, Form 1: run once on mount — load all exercises from DB
  useEffect(() => {
    async function fetchExercises() {
      try {
        const response = await getExercises();
        if (response.data.success) {
          setExercises(response.data.exercises);
        }
      } catch (error) {
        showAlert("Failed to load exercises.", "danger");
        console.error(error);
      } finally {
        setLoading(false);
      }
    }
    fetchExercises();
  }, [showAlert]);

  async function submit(data) {
    try {
      const response = await addExercise(data);
      if (response.data.success) {
        // PHP returns the new id — build the object locally, no re-fetch needed
        const newExercise = { id: response.data.id, ...data };
        setExercises([...exercises, newExercise]);
        setShowForm(false);
        reset();
        showAlert(`"${data.name}" added successfully!`, "success");
      } else {
        showAlert(response.data.message, "danger");
      }
    } catch (error) {
      showAlert("Failed to add exercise.", "danger");
      console.error(error);
    }
  }

  const handleDelete = async (ex) => {
    try {
      const response = await deleteExercise(ex.id);
      if (response.data.success) {
        setExercises(exercises.filter((e) => e.id !== ex.id));
        showAlert(`"${ex.name}" deleted.`, "danger");
      } else {
        showAlert(response.data.message, "danger");
      }
    } catch (error) {
      showAlert("Failed to delete exercise.", "danger");
      console.error(error);
    }
  };

  return (
    <AdminLayout>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h4 className="fw-bold mb-0">Manage Exercises</h4>
        <button
          className="btn btn-success"
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? "✕ Cancel" : "+ Add Exercise"}
        </button>
      </div>

      {showForm && (
        <div className="card p-3 mb-4">
          <h6 className="fw-semibold mb-3">Add New Exercise</h6>
          <form onSubmit={handleSubmit(submit)}>
            <div className="row g-3">
              <div className="col-md-4">
                <label className="form-label">Exercise Name</label>
                <input
                  className="form-control"
                  placeholder="e.g. Bench Press"
                  {...register("name")}
                />
              </div>
              <div className="col-md-4">
                <label className="form-label">Muscle Group</label>
                <input
                  className="form-control"
                  placeholder="e.g. Chest"
                  {...register("muscle")}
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
            </div>
            <button type="submit" className="btn btn-dark mt-3">
              Save Exercise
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
                <th>Muscle</th>
                <th>Level</th>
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
              ) : exercises.length === 0 ? (
                <tr>
                  <td colSpan="5" className="text-center text-muted py-3">
                    No exercises yet.
                  </td>
                </tr>
              ) : (
                exercises.map((ex, i) => (
                  <tr key={ex.id}>
                    <td>{i + 1}</td>
                    <td>{ex.name}</td>
                    <td>{ex.muscle}</td>
                    <td>{ex.level}</td>
                    <td>
                      <button
                        className="btn btn-sm btn-danger"
                        onClick={() => handleDelete(ex)}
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

export default ManageExercises;

// import { useState, useContext } from "react";
// import { useForm } from "react-hook-form";
// import AdminLayout from "./AdminLayout";
// import { AlertContext } from "../../context/AlertContext";

// const ManageExercises = () => {
//   const [exercises, setExercises] = useState([
//     { id: 1, name: "Push Up", muscle: "Chest", level: "Beginner" },
//     { id: 2, name: "Squat", muscle: "Legs", level: "Intermediate" },
//     { id: 3, name: "Deadlift", muscle: "Back", level: "Advanced" },
//   ]);

//   const [showForm, setShowForm] = useState(false);
//   const { register, handleSubmit, reset } = useForm();

//   // Concept 11: consume AlertContext to trigger the global banner
//   const { showAlert } = useContext(AlertContext);

//   function submit(data) {
//     const newExercise = { id: exercises.length + 1, ...data };
//     setExercises([...exercises, newExercise]);
//     setShowForm(false);
//     reset();
//     showAlert(`"${data.name}" added successfully!`, "success");
//   }

//   const handleDelete = (ex) => {
//     setExercises(exercises.filter((e) => e.id !== ex.id));
//     showAlert(`"${ex.name}" deleted successfully!`, "danger");
//   };

//   return (
//     <AdminLayout>
//       <div className="d-flex justify-content-between align-items-center mb-4">
//         <h4 className="fw-bold mb-0">Manage Exercises</h4>
//         <button
//           className="btn btn-success"
//           onClick={() => setShowForm(!showForm)}
//         >
//           {showForm ? "✕ Cancel" : "+ Add Exercise"}
//         </button>
//       </div>

//       {showForm && (
//         <div className="card p-3 mb-4">
//           <h6 className="fw-semibold mb-3">Add New Exercise</h6>
//           <form onSubmit={handleSubmit(submit)}>
//             <div className="row g-3">
//               <div className="col-md-4">
//                 <label className="form-label">Exercise Name</label>
//                 <input
//                   className="form-control"
//                   placeholder="e.g. Bench Press"
//                   {...register("name")}
//                 />
//               </div>
//               <div className="col-md-4">
//                 <label className="form-label">Muscle Group</label>
//                 <input
//                   className="form-control"
//                   placeholder="e.g. Chest"
//                   {...register("muscle")}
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
//             </div>
//             <button type="submit" className="btn btn-dark mt-3">
//               Save Exercise
//             </button>
//           </form>
//         </div>
//       )}

//       <div className="card">
//         <div className="card-body p-0">
//           <table className="table table-hover table-bordered mb-0">
//             <thead className="table-dark">
//               <tr>
//                 <th>#</th>
//                 <th>Name</th>
//                 <th>Muscle</th>
//                 <th>Level</th>
//                 <th>Actions</th>
//               </tr>
//             </thead>
//             <tbody>
//               {exercises.map((ex) => (
//                 <tr key={ex.id}>
//                   <td>{ex.id}</td>
//                   <td>{ex.name}</td>
//                   <td>{ex.muscle}</td>
//                   <td>{ex.level}</td>
//                   <td>
//                     <button
//                       className="btn btn-sm btn-danger"
//                       onClick={() => handleDelete(ex)}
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

// export default ManageExercises;
