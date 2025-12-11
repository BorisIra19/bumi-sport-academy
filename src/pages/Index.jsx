import React from "react";
import { useNavigate } from "react-router-dom";

const Index = () => {
    const navigate = useNavigate();

    return (
        <div style={{padding: "50px", textAlign: "center", minHeight: "100vh", backgroundColor: "#f0f0f0"}}>
            <h1 style={{fontSize: "42px", marginBottom: "20px", color: "#2563eb"}}>Bumi Sport Academy</h1>
            <p style={{fontSize: "18px", marginBottom: "30px", color: "#4b5563"}}>Welcome to our premier sports training academy</p>
            
            <div style={{display: "flex", gap: "20px", justifyContent: "center", marginTop: "40px"}}>
                <button 
                    onClick={() => navigate('/login')}
                    style={{padding: "12px 24px", background: "#2563eb", color: "white", border: "none", borderRadius: "8px", fontSize: "16px", cursor: "pointer"}}
                >
                    Login
                </button>
                <button 
                    onClick={() => navigate('/register')}
                    style={{padding: "12px 24px", background: "#059669", color: "white", border: "none", borderRadius: "8px", fontSize: "16px", cursor: "pointer"}}
                >
                    Register
                </button>
                <button 
                    onClick={() => navigate('/dashboard')}
                    style={{padding: "12px 24px", background: "#7c3aed", color: "white", border: "none", borderRadius: "8px", fontSize: "16px", cursor: "pointer"}}
                >
                    Dashboard
                </button>
            </div>
            
            <div style={{marginTop: "50px", padding: "20px", background: "white", borderRadius: "10px", maxWidth: "800px", margin: "40px auto"}}>
                <h2 style={{color: "#1f2937", marginBottom: "15px"}}>Our Programs</h2>
                <p style={{color: "#6b7280", lineHeight: "1.6"}}>
                    Professional training in football, basketball, athletics, and more. 
                    Expert coaches, modern facilities, and personalized training programs.
                </p>
            </div>
        </div>
    );
};

export default Index;