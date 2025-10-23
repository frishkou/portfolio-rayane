import React, { useState } from "react";

export default function Contact() {
  const [status, setStatus] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("Message envoyé ✅ (simulation)");
  };

  return (
    <div className="col-md-6 mx-auto">
      <h2 className="text-center mb-3">Contact</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          className="form-control mb-2"
          placeholder="Nom"
          required
        />
        <input
          type="email"
          className="form-control mb-2"
          placeholder="Email"
          required
        />
        <textarea
          className="form-control mb-2"
          placeholder="Message"
          rows="4"
          required
        />
        <button className="btn btn-primary w-100">Envoyer</button>
      </form>
      {status && <p className="text-success mt-3 text-center">{status}</p>}
    </div>
  );
}
