import React, { useState } from "react";
import axios from "axios";

export default function AddTrip() {
  const [trip, setTrip] = useState({
    title: "",
    destination: "",
    startDate: "",
    endDate: "",
    budget: "",
    notes: ""
  });

  const handleChange = (e) => {
    setTrip({ ...trip, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post("http://localhost:5000/api/trips", trip);
    alert("Trip added successfully!");
    setTrip({ title: "", destination: "", startDate: "", endDate: "", budget: "", notes: "" });
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Add New Trip</h2>
      <form onSubmit={handleSubmit} style={styles.form}>
        <input name="title" placeholder="Trip Title" value={trip.title} onChange={handleChange} required />
        <input name="destination" placeholder="Destination" value={trip.destination} onChange={handleChange} required />
        <label>Start Date:</label>
        <input type="date" name="startDate" value={trip.startDate} onChange={handleChange} required />
        <label>End Date:</label>
        <input type="date" name="endDate" value={trip.endDate} onChange={handleChange} required />
        <input name="budget" placeholder="Budget" value={trip.budget} onChange={handleChange} required />
        <textarea name="notes" placeholder="Notes" value={trip.notes} onChange={handleChange}></textarea>
        <button type="submit">Add Trip</button>
      </form>
    </div>
  );
}

const styles = {
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    maxWidth: "400px"
  }
};
