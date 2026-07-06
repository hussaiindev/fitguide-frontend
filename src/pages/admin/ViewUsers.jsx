import { useState, useEffect, useContext } from "react";
import AdminLayout from "./AdminLayout";
import { AlertContext } from "../../context/AlertContext";
import { getUsers, deleteUser } from "../../services/authService";

function ViewUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const { showAlert } = useContext(AlertContext);

  useEffect(() => {
    async function fetchUsers() {
      try {
        const response = await getUsers();
        if (response.data.success) {
          setUsers(response.data.users);
        }
      } catch (error) {
        showAlert("Failed to load users.", "danger");
        console.error(error);
      } finally {
        setLoading(false);
      }
    }
    fetchUsers();
  }, [showAlert]);

  const handleRemove = async (user) => {
    try {
      const response = await deleteUser(user.id);
      if (response.data.success) {
        setUsers(users.filter((u) => u.id !== user.id));
        showAlert(`"${user.name}" removed.`, "danger");
      } else {
        showAlert(response.data.message, "danger");
      }
    } catch (error) {
      showAlert("Failed to remove user.", "danger");
      console.error(error);
    }
  };

  return (
    <AdminLayout>
      <h4 className="fw-bold mb-4">
        Registered Users{" "}
        <span className="badge bg-secondary ms-2">{users.length}</span>
      </h4>

      <div className="card">
        <div className="card-body p-0">
          <table className="table table-hover table-bordered mb-0">
            <thead className="table-dark">
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>Email</th>
                <th>Joined</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="5" className="text-center py-3">
                    Loading...
                  </td>
                </tr>
              ) : users.length === 0 ? (
                <tr>
                  <td colSpan="5" className="text-center text-muted py-3">
                    No registered users.
                  </td>
                </tr>
              ) : (
                users.map((user, i) => (
                  <tr key={user.id}>
                    <td>{i + 1}</td>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                    <td>{user.created_at}</td>
                    <td>
                      <button
                        className="btn btn-sm btn-danger"
                        onClick={() => handleRemove(user)}
                      >
                        Remove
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
}

export default ViewUsers;

// // Concept 1: Functional Component
// // Concept 3: useState — users array
// // Concept 4: State & Re-rendering — removing user instantly updates UI
// // Concept 5: Event Handling — handleRemove
// // Concept 9: Dynamic Rendering — rows from state

// import { useState } from "react";
// import AdminLayout from "./AdminLayout";

// function ViewUsers() {
//   // Concept 3: useState — users stored in state
//   const [users, setUsers] = useState([
//     { id: 1, name: "Ali Khan", email: "ali@email.com", joined: "Jan 5" },
//     { id: 2, name: "Sara Ahmed", email: "sara@email.com", joined: "Jan 7" },
//     { id: 3, name: "Usman Raza", email: "usman@email.com", joined: "Jan 10" },
//   ]);

//   // Concept 5: Event Handling — removes user by id
//   const handleRemove = (id) => {
//     // Concept 4: setState triggers re-render, user disappears from table
//     setUsers(users.filter((u) => u.id !== id));
//   };

//   return (
//     <AdminLayout>
//       <h4 className="fw-bold mb-4">
//         Registered Users{" "}
//         {/* Concept 9: Dynamic Rendering — live count from state */}
//         <span className="badge bg-secondary ms-2">{users.length}</span>
//       </h4>

//       <div className="card">
//         <div className="card-body p-0">
//           <table className="table table-hover table-bordered mb-0">
//             <thead className="table-dark">
//               <tr>
//                 <th>#</th>
//                 <th>Name</th>
//                 <th>Email</th>
//                 <th>Joined</th>
//                 <th>Action</th>
//               </tr>
//             </thead>
//             <tbody>
//               {/* Concept 9: Dynamic Rendering */}
//               {users.map((user, i) => (
//                 <tr key={user.id}>
//                   <td>{i + 1}</td>
//                   <td>{user.name}</td>
//                   <td>{user.email}</td>
//                   <td>{user.joined}</td>
//                   <td>
//                     <button
//                       className="btn btn-sm btn-danger"
//                       onClick={() => handleRemove(user.id)}
//                     >
//                       Remove
//                     </button>
//                   </td>
//                 </tr>
//               ))}
//               {/* Concept 9: shown when no users remain */}
//               {users.length === 0 && (
//                 <tr>
//                   <td colSpan="5" className="text-center text-muted py-3">
//                     No registered users.
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </AdminLayout>
//   );
// }

// export default ViewUsers;
