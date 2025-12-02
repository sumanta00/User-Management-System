import { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function UserManagement() {
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [editIndex, setEditIndex] = useState(null);
  const [newUser, setNewUser] = useState({ name: "", email: "" });

  const staticUser = {
    username: "admin",
    password: "12345"
  };

  function login() {
    if (username === staticUser.username && password === staticUser.password) {
      setIsAuthenticated(true);
      fetchUsers();
    } else {
      alert("Invalid Credentials");
    }
  }

  const fetchUsers = async () => {
    setLoading(true);
    const res = await fetch("https://jsonplaceholder.typicode.com/users");
    const data = await res.json();
    setUsers(data);
    setFilteredUsers(data);
    setLoading(false);
  };

  const handleSearch = (e) => {
    const term = e.target.value.toLowerCase();
    setSearchTerm(term);
    const filtered = users.filter((u) =>
      u.name.toLowerCase().includes(term) || u.email.toLowerCase().includes(term)
    );
    setFilteredUsers(filtered);
  };

  const handleChange = (e) => {
    setNewUser({ ...newUser, [e.target.name]: e.target.value });
  };

  function addUser() {
    const newEntry = { ...newUser, id: Date.now() };
    const updated = [...users, newEntry];
    setUsers(updated);
    setFilteredUsers(updated);
    setNewUser({ name: "", email: "" });
  }

  // function deleteUser(id) {
  //   const updated = users.filter((u) => u.id !== id);
  //   setUsers(updated);
  //   setFilteredUsers(updated);
  // }

  function deleteUser(id){
    const updated=users.filter((u)=> u.id !== id);
    setUsers(updated);
    setFilteredUsers(updated);
  }

  function updateUser() {
    const updated = [...users];
    updated[editIndex] = { ...updated[editIndex], ...newUser };
    setUsers(updated);
    setFilteredUsers(updated);
    setEditIndex(null);
    setNewUser({ name: "", email: "" });
  }

  function startEdit(index) {
    setEditIndex(index);
    setNewUser({ name: users[index].name, email: users[index].email });
  }
  
  // function handleSubmit(e) {
  //   e.preventDefault();
  //   if (editIndex !== null) {
  //     updateUser();
  //   } else {
  //     addUser();
  //   }
  // }

  function handleSubmit(e){
    e.preventDefault();
    if(editIndex!== null){
      updateUser();
    }else{
      addUser();
    }
  }

  

  if (!isAuthenticated) {
    return (
      <div className="container mt-5 col-md-4">
        <h3 className="mb-3">Login</h3>
        <input
          className="form-control mb-2"
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <input
          className="form-control mb-3"
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button className="btn btn-primary" onClick={login}>Login</button>
      </div>
    );
  }

  return (
    <div className="container my-5">
      <h2 className="mb-4 text-center">User Management</h2>

      <input
        type="text"
        className="form-control mb-3"
        placeholder="Search user by name or email..."
        value={searchTerm}
        onChange={handleSearch}
      />

      <form onSubmit={handleSubmit}>
        <div className="mb-4 row">
          <div className="col-md-4">
            <input
              type="text"
              className="form-control mb-2"
              name="name"
              placeholder="Name"
              value={newUser.name}
              onChange={handleChange}
              required
            />
          </div>
          <div className="col-md-4">
            <input
              type="email"
              className="form-control mb-2"
              name="email"
              placeholder="Email"
              value={newUser.email}
              onChange={handleChange}
              required
            />
          </div>
          <div className="col-md-4">
            <button
              type="submit"
              className={`btn w-100 ${editIndex !== null ? "btn-warning" : "btn-success"}`}
            >
              {editIndex !== null ? "Update User" : "Add"}
            </button>
          </div>
        </div>
      </form>

      {loading ? (
        <p>Loading users...</p>
      ) : (
        <table className="table table-bordered table-hover">
          <thead className="table-dark">
            <tr>
              <th>Sl.No.</th>
              <th>Name</th>
              <th>Email</th>
              <th>Edit & Del</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.map((user, idx) => (
              <tr key={user.id}>
                <td>{idx + 1}</td>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>
                  <button
                    className="btn btn-primary btn-sm me-2"
                    onClick={() => startEdit(idx)}
                  >
                    Edit
                  </button>
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => deleteUser(user.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default UserManagement;