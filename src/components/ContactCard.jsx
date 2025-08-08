import React from "react";
import { useNavigate } from "react-router-dom";

export const ContactCard = ({ contact, onDelete }) => {
    const navigate = useNavigate();
    const defaultImg = "https://i.ibb.co/ZYW3VTp/brown-profile.png";

    return (
        <div
            className="contact-card"
            style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                border: "1px solid #ddd",
                borderRadius: "10px",
                padding: "1rem",
                marginBottom: "1rem",
                backgroundColor: "white",
                gap: "1rem"
            }}
        >
            {/* Imagen */}
            <img
                src={defaultImg}
                alt="avatar"
                style={{
                    width: "60px",
                    height: "60px",
                    borderRadius: "50%",
                    objectFit: "cover"
                }}
            />

            {/* Info */}
            <div style={{ flex: 1 }}>
                <h3 style={{ margin: 0 }}>{contact.name}</h3>
                <p style={{ margin: "4px 0" }}>📞 {contact.phone}</p>
                <p style={{ margin: "4px 0" }}>📧 {contact.email}</p>
                <p style={{ margin: "4px 0" }}>📍 {contact.address}</p>
            </div>

            {/* Botones */}
            <div style={{ display: "flex", gap: "10px" }}>
                <button onClick={() => navigate(`/edit-contact/${contact.id}`)}>✏️</button>
                <button onClick={() => onDelete(contact.id)}>🗑️</button>
            </div>
        </div>
    );
};