import React, { useState } from "react";
import { useGlobalContext } from "../hooks/useGlobalReducer";
import { useNavigate } from "react-router-dom";

export const ContactForm = () => {
  const { actions } = useGlobalContext();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    address: ""
  });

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

    await actions.addContact(form);
    navigate("/"); // ← volver a la lista
};

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <input
        type="text"
        name="name"
        placeholder="Full Name"
        required
        value={form.name}
        onChange={handleChange}
      />
      <input
        type="email"
        name="email"
        placeholder="Enter email"
        required
        value={form.email}
        onChange={handleChange}
      />
      <input
        type="text"
        name="phone"
        placeholder="Enter phone"
        required
        value={form.phone}
        onChange={handleChange}
      />
      <input
        type="text"
        name="address"
        placeholder="Enter address"
        required
        value={form.address}
        onChange={handleChange}
      />
      <button type="submit">Save</button>
    </form>
  );
};