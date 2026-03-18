import { useEffect, useState } from "react";
import API from "../services/api";

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [plants, setPlants] = useState([]);
  const [categories, setCategories] = useState([]);
  const [locations, setLocations] = useState([]);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [category_id, setCategoryId] = useState("");
  const [location_id, setLocationId] = useState("");

  // fetch user info & plants
  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    setUser(storedUser);

    fetchPlants();
    fetchCategories();
    fetchLocations();
  }, []);

  const fetchPlants = async () => {
    try {
      const res = await API.get("/plants", {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      setPlants(res.data);
    } catch (err) {
      console.log(err);
      alert("Error fetching plants");
    }
  };

  const fetchCategories = async () => {
    try {
      const res = await API.get("/categories", {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      setCategories(res.data);
    } catch (err) {
      console.log(err);
      alert("Error fetching categories");
    }
  };

  const fetchLocations = async () => {
    try {
      const res = await API.get("/locations", {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      setLocations(res.data);
    } catch (err) {
      console.log(err);
      alert("Error fetching locations");
    }
  };

  const handleAddPlant = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post(
        "/plants",
        { name, description, price, category_id, location_id },
        { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } }
      );
      alert("Plant added!");
      fetchPlants(); // refresh list
    } catch (err) {
      console.log(err.response?.data || err);
      alert("Error adding plant");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this plant?")) return;
    try {
      await API.delete(`/plants/${id}`, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      alert("Plant deleted!");
      fetchPlants(); // refresh list
    } catch (err) {
      console.log(err);
      alert("Error deleting plant");
    }
  };

  return (
    <div style={{ maxWidth: "800px", margin: "auto", marginTop: "50px" }}>
      <h1>Bienvenue {user?.name}</h1>

      {/* Add plant form */}
      <h2>Add Plant</h2>
      <form onSubmit={handleAddPlant} style={{ display: "flex", flexDirection: "column" }}>
        <input placeholder="Name" onChange={(e) => setName(e.target.value)} required style={{ marginBottom: "8px" }} />
        <input placeholder="Description" onChange={(e) => setDescription(e.target.value)} required style={{ marginBottom: "8px" }} />
        <input placeholder="Price" type="number" onChange={(e) => setPrice(e.target.value)} required style={{ marginBottom: "8px" }} />

        {/* Category dropdown */}
        <select onChange={(e) => setCategoryId(e.target.value)} required style={{ marginBottom: "8px" }}>
          <option value="">Select Category</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.name}
            </option>
          ))}
        </select>

        {/* Location dropdown */}
        <select onChange={(e) => setLocationId(e.target.value)} required style={{ marginBottom: "8px" }}>
          <option value="">Select Location</option>
          {locations.map((loc) => (
            <option key={loc.id} value={loc.id}>
              {loc.name} - {loc.city} ({loc.type})
            </option>
          ))}
        </select>

        <button type="submit">Add Plant</button>
      </form>

      {/* Plants list */}
      <h2>Liste des Plants</h2>
      <ul>
        {plants.map((plant) => (
          <li key={plant.id} style={{ marginBottom: "8px" }}>
            {plant.name} - {plant.description} - ${plant.price} - Category: {plant.category?.name || plant.category_id} - Location: {plant.location?.name || plant.location_id}
            <button onClick={() => handleDelete(plant.id)} style={{ marginLeft: "10px", cursor: "pointer" }}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}