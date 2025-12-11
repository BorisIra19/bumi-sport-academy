import React from "react";
import { Link } from "react-router-dom";

export default function Navigation() {
  return (
    <nav style={{
      padding: "20px",
      background: "linear-gradient(to right, #1e40af, #1e3a8a)",
      color: "white",
      width: "100%",
      position: "fixed",
      top: 0,
      left: 0,
      zIndex: 1000,
      boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)"
    }}>
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        maxWidth: "1200px",
        margin: "0 auto"
      }}>
        <Link 
          to="/" 
          style={{
            color: "white", 
            textDecoration: "none",
            fontSize: "20px",
            fontWeight: "bold"
          }}
        >
          Bumi Sport Academy
        </Link>
        
        <div style={{display: "flex", gap: "20px"}}>
          <Link 
            to="/" 
            style={{
              color: "white", 
              textDecoration: "none",
              padding: "8px 16px",
              borderRadius: "4px"
            }}
          >
            Home
          </Link>
          <Link 
            to="/login" 
            style={{
              color: "white", 
              textDecoration: "none",
              padding: "8px 16px",
              borderRadius: "4px"
            }}
          >
            Login
          </Link>
          <Link 
            to="/register" 
            style={{
              color: "white", 
              textDecoration: "none",
              padding: "8px 16px",
              borderRadius: "4px"
            }}
          >
            Register
          </Link>
        </div>
      </div>
    </nav>
  );
}