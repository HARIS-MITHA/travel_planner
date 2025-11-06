import React, { useEffect, useState } from "react";
import axios from "axios";

export default function Home() {
  const [trips, setTrips] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/trips")
      .then(res => setTrips(res.data))
      .catch(err => console.error(err));
  }, []);

  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:5000/api/trips/${id}`);
    setTrips(trips.filter(trip => trip._id !== id));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>My Planned Trips</h2>
      {trips.length === 0 ? (
        <p>No trips yet! Add one from the “Add Trip” page.</p>
      ) : (
        trips.map(trip => (
          <div key={trip._id} style={styles.card}>
            <h3>{trip.title}</h3>
            <p><strong>Destination:</strong> {trip.destination}</p>
            <p><strong>Dates:</strong> {trip.startDate} → {trip.endDate}</p>
            <p><strong>Budget:</strong> ₹{trip.budget}</p>
            <p>{trip.notes}</p>
            <button onClick={() => handleDelete(trip._id)}>Delete</button>
          </div>
        ))
      )}
    </div>
  );
}

const styles = {
  card: {
    border: "1px solid #ccc",
    padding: "15px",
    borderRadius: "10px",
    marginBottom: "15px"
  }
};
