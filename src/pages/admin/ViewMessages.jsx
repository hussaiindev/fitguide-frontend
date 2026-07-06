import { Fragment, useState, useEffect, useContext } from "react";
import AdminLayout from "./AdminLayout";
import { AlertContext } from "../../context/AlertContext";
import { getMessages, deleteMessage } from "../../services/authService";

const ViewMessages = () => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeReply, setActiveReply] = useState(null);
  const [replyText, setReplyText] = useState("");

  const { showAlert } = useContext(AlertContext);

  useEffect(() => {
    async function fetchMessages() {
      try {
        const response = await getMessages();
        if (response.data.success) {
          setMessages(response.data.messages);
        }
      } catch (error) {
        showAlert("Failed to load messages.", "danger");
        console.error(error);
      } finally {
        setLoading(false);
      }
    }
    fetchMessages();
  }, [showAlert]);

  const handleRemove = async (msg) => {
    try {
      const response = await deleteMessage(msg.id);
      if (response.data.success) {
        setMessages(messages.filter((m) => m.id !== msg.id));
        showAlert("Message removed.", "danger");
      } else {
        showAlert(response.data.message, "danger");
      }
    } catch (error) {
      showAlert("Failed to remove message.", "danger");
      console.error(error);
    }
  };

  const handleReplyToggle = (id) => {
    setActiveReply(activeReply === id ? null : id);
    setReplyText("");
  };

  const handleSendReply = (name) => {
    alert(`Reply sent to ${name}: "${replyText}"`);
    setActiveReply(null);
    setReplyText("");
  };

  return (
    <AdminLayout>
      <h4 className="fw-bold mb-4">
        User Messages{" "}
        <span className="badge bg-danger ms-2">{messages.length}</span>
      </h4>

      <div className="card">
        <div className="card-body p-0">
          <table className="table table-hover table-bordered mb-0">
            <thead className="table-dark">
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>Email</th>
                <th>Message</th>
                <th>Date</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="6" className="text-center py-3">
                    Loading...
                  </td>
                </tr>
              ) : messages.length === 0 ? (
                <tr>
                  <td colSpan="6" className="text-center text-muted py-3">
                    No messages.
                  </td>
                </tr>
              ) : (
                messages.map((msg, i) => (
                  // Fragment with key — fixes Bug #1 from the audit
                  <Fragment key={msg.id}>
                    <tr>
                      <td>{i + 1}</td>
                      <td>{msg.name}</td>
                      <td>{msg.email}</td>
                      <td>{msg.message}</td>
                      <td>{msg.created_at}</td>
                      <td>
                        <button
                          className="btn btn-sm btn-primary me-1"
                          onClick={() => handleReplyToggle(msg.id)}
                        >
                          {activeReply === msg.id ? "Cancel" : "Reply"}
                        </button>
                        <button
                          className="btn btn-sm btn-danger"
                          onClick={() => handleRemove(msg)}
                        >
                          Remove
                        </button>
                      </td>
                    </tr>
                    {activeReply === msg.id && (
                      <tr>
                        <td colSpan="6" className="bg-light">
                          <div className="d-flex gap-2 p-2">
                            <input
                              className="form-control"
                              placeholder={`Reply to ${msg.name}...`}
                              value={replyText}
                              onChange={(e) => setReplyText(e.target.value)}
                            />
                            <button
                              className="btn btn-success"
                              onClick={() => handleSendReply(msg.name)}
                            >
                              Send
                            </button>
                          </div>
                        </td>
                      </tr>
                    )}
                  </Fragment>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
  );
};

export default ViewMessages;
// // Concept 1: Functional Component (arrow function)
// // Concept 3: useState — messages list, activeReply
// // Concept 4: State & Re-rendering — removing/replying updates UI instantly
// // Concept 5: Event Handling — handleRemove, handleReply
// // Concept 9: Dynamic Rendering — reply box shown conditionally per row

// import { useState } from "react";
// import AdminLayout from "./AdminLayout";

// const ViewMessages = () => {
//   // Concept 3: useState
//   const [messages, setMessages] = useState([
//     {
//       id: 1,
//       name: "Ali Khan",
//       email: "ali@email.com",
//       message: "Hello, I have a question about my workout plan.",
//       date: "Jan 5",
//     },
//     {
//       id: 2,
//       name: "Sara Ahmed",
//       email: "sara@email.com",
//       message: "Hi, I'm having trouble with my nutrition plan.",
//       date: "Jan 7",
//     },
//     {
//       id: 3,
//       name: "Usman Raza",
//       email: "usman@email.com",
//       message: "Can you suggest a beginner exercise routine?",
//       date: "Jan 9",
//     },
//   ]);

//   const [activeReply, setActiveReply] = useState(null); // stores id of open reply box
//   const [replyText, setReplyText] = useState("");

//   // Concept 5: Event Handling
//   const handleRemove = (id) => {
//     setMessages(messages.filter((m) => m.id !== id));
//   };

//   const handleReplyToggle = (id) => {
//     // Concept 4: toggling activeReply causes re-render showing/hiding reply box
//     setActiveReply(activeReply === id ? null : id);
//     setReplyText("");
//   };

//   const handleSendReply = (name) => {
//     alert(`Reply sent to ${name}: "${replyText}"`);
//     setActiveReply(null);
//     setReplyText("");
//   };

//   return (
//     <AdminLayout>
//       <h4 className="fw-bold mb-4">
//         User Messages{" "}
//         <span className="badge bg-danger ms-2">{messages.length}</span>
//       </h4>

//       <div className="card">
//         <div className="card-body p-0">
//           <table className="table table-hover table-bordered mb-0">
//             <thead className="table-dark">
//               <tr>
//                 <th>#</th>
//                 <th>Name</th>
//                 <th>Email</th>
//                 <th>Message</th>
//                 <th>Date</th>
//                 <th>Action</th>
//               </tr>
//             </thead>
//             <tbody>
//               {messages.map((msg, i) => (
//                 <>
//                   <tr key={msg.id}>
//                     <td>{i + 1}</td>
//                     <td>{msg.name}</td>
//                     <td>{msg.email}</td>
//                     <td>{msg.message}</td>
//                     <td>{msg.date}</td>
//                     <td>
//                       <button
//                         className="btn btn-sm btn-primary me-1"
//                         onClick={() => handleReplyToggle(msg.id)}
//                       >
//                         {/* Concept 9: Dynamic Rendering — button label changes */}
//                         {activeReply === msg.id ? "Cancel" : "Reply"}
//                       </button>
//                       <button
//                         className="btn btn-sm btn-danger"
//                         onClick={() => handleRemove(msg.id)}
//                       >
//                         Remove
//                       </button>
//                     </td>
//                   </tr>

//                   {/* Concept 9: Dynamic Rendering — reply row only for active message */}
//                   {activeReply === msg.id && (
//                     <tr key={`reply-${msg.id}`}>
//                       <td colSpan="6" className="bg-light">
//                         <div className="d-flex gap-2 p-2">
//                           <input
//                             className="form-control"
//                             placeholder={`Reply to ${msg.name}...`}
//                             value={replyText}
//                             onChange={(e) => setReplyText(e.target.value)}
//                           />
//                           <button
//                             className="btn btn-success"
//                             onClick={() => handleSendReply(msg.name)}
//                           >
//                             Send
//                           </button>
//                         </div>
//                       </td>
//                     </tr>
//                   )}
//                 </>
//               ))}

//               {messages.length === 0 && (
//                 <tr>
//                   <td colSpan="6" className="text-center text-muted py-3">
//                     No messages.
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </AdminLayout>
//   );
// };

// export default ViewMessages;
