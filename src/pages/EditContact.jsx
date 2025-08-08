import React, { useState, useEffect } from "react";
import { useGlobalContext } from "../hooks/useGlobalReducer";
import { useParams, useNavigate } from "react-router-dom";

const EditContact = () => {
    const { id } = useParams();
    const { store, actions } = useGlobalContext();
    const navigate = useNavigate();

    const [form, setForm] = useState({
        name: "",
        phone: "",
        email: "",
        address: ""
    });

    useEffect(() => {
        const contact = store.contacts.find(c => c.id === parseInt(id));
        if (contact) {
            setForm(contact);
        }
    }, [id, store.contacts]);

    const handleChange = e => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
    e.preventDefault();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^[0-9]{8,}$/;

    if (!form.name.trim()) {
        alert("El nombre no puede estar vacío");
        return;
    }

    if (!emailRegex.test(form.email)) {
        alert("Correo electrónico no válido");
        return;
    }

    if (!phoneRegex.test(form.phone)) {
        alert("El teléfono debe tener al menos 8 dígitos y solo números");
        return;
    }

    if (!form.address.trim()) {
        alert("La dirección no puede estar vacía");
        return;
    }

    await actions.updateContact(id, form);
    navigate("/");
};

    return (
        <div className="container">
            <h2>Edit Contact</h2>
            <form onSubmit={handleSubmit}>
                <input type="text" name="name" value={form.name} onChange={handleChange} />
                <input type="email" name="email" value={form.email} onChange={handleChange} />
                <input type="text" name="phone" value={form.phone} onChange={handleChange} />
                <input type="text" name="address" value={form.address} onChange={handleChange} />
                <button type="submit">Guardar cambios</button>
            </form>
        </div>
    );
};

export default EditContact;