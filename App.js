import { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

function App() {

  const [name, setName] = useState("");
  const [bio, setBio] = useState("");
  const [url, setUrl] = useState("");

  const [users, setUsers] = useState([]);

  const getUsers = async () => {

    try {

      const response = await axios.get(
        "http://localhost:5000/users"
      );

      setUsers(response.data);

    } catch (error) {

      console.log(error);

    }

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    const userData = {
      name,
      bio,
      img_url: url
    };

    try {

      const response = await axios.post(
        "http://localhost:5000/add",
        {
          data: userData
        }
      );

      alert(response.data);

      getUsers();

      setName("");
      setBio("");
      setUrl("");

    } catch (error) {

      console.log(error);
      alert("Error adding user");

    }

  };

  const deleteUser = async (id) => {

    try {

      const response = await axios.delete(
        "http://localhost:5000/delete-user",
        {
          data: { id }
        }
      );

      alert(response.data);

      getUsers();

    } catch {

      alert("Error");

    }

  };

  useEffect(() => {

    getUsers();

  }, []);

  return (

    <div className="container">

      <h1 className="title">
        User Profile Cards
      </h1>

      <form
        onSubmit={handleSubmit}
        className="form"
      >

        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <textarea
          placeholder="Enter Bio"
          value={bio}
          onChange={(e) => setBio(e.target.value)}
        />

        <input
          type="text"
          placeholder="Enter Image URL"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
        />

        <button type="submit">
          Add User
        </button>

      </form>

      <div className="card-container">

        {
          users.map((item) => {

            return (

              <div
                className="card"
                key={item.id}
              >

                <img
                  src={item.image_url}
                  alt={item.name}
                  className="profile-img"
                />

                <h2>{item.name}</h2>

                <p>{item.bio}</p>

                <button
                  className="delete-btn"
                  onClick={() => deleteUser(item.id)}
                >
                  Delete
                </button>

              </div>

            );

          })
        }

      </div>

    </div>

  );
}

export default App;