import React from "react";
import { ContactForm } from "../components/ContactForm";
import { Link, useNavigate } from "react-router-dom"; // puedes combinar imports

const AddContact = () => {
  

  return (
    <div className="container">
      <h2>Add a new contact</h2>
      <ContactForm/> {/* ← pasamos navigate como prop */}
      <Link to="/">← or get back to contacts</Link>
    </div>
  );
};

export default AddContact;
