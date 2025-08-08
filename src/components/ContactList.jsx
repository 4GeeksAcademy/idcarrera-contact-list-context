import React, { useEffect } from "react";
import { useGlobalContext } from "../hooks/useGlobalReducer";
import { ContactCard } from "./ContactCard";

export const ContactList = () => {
    const { store, actions } = useGlobalContext();

    useEffect(() => {
        actions.loadContacts();
    }, []);

    const handleDelete = (id) => {
        if (confirm("¿Seguro que quieres eliminar este contacto?")) {
            actions.deleteContact(id);
        }
    };

    return (
        <div className="contact-list">
            {store.contacts.length === 0 ? (
                <p>No hay contactos aún.</p>
            ) : (
                store.contacts.map(contact => (
                    <ContactCard key={contact.id} contact={contact} onDelete={handleDelete} />
                ))
            )}
        </div>
    );
};
