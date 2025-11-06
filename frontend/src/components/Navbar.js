import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css"; // optional if you want to style later

export default function Navbar() {
  return (
    <nav style={styles.nav}>
      <h2 style={styles.title}>🌍 Smart Travel Planner</h2>
      <div>
        <Link style={styles.link} to="/">Home</Link>
        <Link style={styles.link} to="/add">Add Trip</Link>
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    background: "#2C3E50",
    color: "white",
    padding: "15px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
  },
  link: {
    color: "white",
    textDecoration: "none",
    marginLeft: "15px"
  },
  title: {
    margin: 0
  }
};
