import React from "react";
import { ContactList } from "../components/ContactList";
import { Link } from "react-router-dom";

const Home = () => {
    return (
        <div className="container">
            <div
                style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: "1rem"
                }}
            >
                <h1>Agenda de Contactos</h1>
                <Link to="/add-contact">
                    <button style={{
                        backgroundColor: "green",
                        color: "white",
                        padding: "10px 16px",
                        border: "none",
                        borderRadius: "6px",
                        fontWeight: "bold",
                        cursor: "pointer"
                    }}>
                        Add new contact
                    </button>
                </Link>
            </div>
            <hr />
            <h2>Mis Contactos</h2>
            <ContactList />
        </div>
    );
};

export default Home;