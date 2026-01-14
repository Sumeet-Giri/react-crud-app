import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";


function App() {
  const [users, setUsers] = useState([]);
  const [firstName, setFirstName] = useState("");

  useEffect(() => {
    axios
      .get("https://dummyjson.com/users")
      .then((response) => {
        setUsers(response.data.users);
      })
      .catch((error) => {
        console.error("Error fetching users:", error);
      });
  }, []);

  const addUser = () => {
    if (firstName.trim() === "") {
      alert("Name cannot be empty");
      return;
    }

    axios
      .post("https://dummyjson.com/users/add", {
        firstName: firstName,
      })
      .then((response) => {
        setUsers([...users, response.data]);
        setFirstName("");
      })
      .catch((error) => {
        console.error("Error adding user:", error);
      });
  };

  const updateUser = (id) => {
    const newName = prompt("Enter new first name:");

    if (!newName || newName.trim() === "") {
      alert("Name cannot be empty");
      return;
    }

    axios
      .put(`https://dummyjson.com/users/${id}`, {
        firstName: newName,
      })
      .then((response) => {
        setUsers(
          users.map((user) =>
            user.id === id ? response.data : user
          )
        );
      })
      .catch((error) => {
        console.error("Error updating user:", error);
      });
  };

  const deleteUser = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this user?"
    );

    if (!confirmDelete) return;

    axios
      .delete(`https://dummyjson.com/users/${id}`)
      .then(() => {
        setUsers(users.filter((user) => user.id !== id));
      })
      .catch((error) => {
        console.error("Error deleting user:", error);
      });
  };

  return (
  <div className="app-wrapper">
  <div className="container">

    <h1>User Management</h1>

    <div className="input-group">
      <input
        type="text"
        placeholder="Enter first name"
        value={firstName}
        onChange={(e) => setFirstName(e.target.value)}
      />
      <button onClick={addUser}>Add</button>
    </div>

    <ul>
      {users.map((user) => (
        <li className="user-item" key={user.id}>
          <span className="user-name">
            {user.firstName} {user.lastName}
          </span>

          <div className="actions">
            <button onClick={() => updateUser(user.id)}>
              Update
            </button>
            <button onClick={() => deleteUser(user.id)}>
              Delete
            </button>
          </div>
        </li>
      ))}
    </ul>
  </div>
</div>
);


}

export default App;
