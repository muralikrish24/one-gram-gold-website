import { useState } from "react";
import PageHeader from "../components/PageHeader.jsx";
import { shop } from "../config.js";

export default function Contact() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const send = (e) => {
    e.preventDefault();
    const text = encodeURIComponent(`Hi, I'm ${name}. ${message}`);
    window.open(`https://wa.me/${shop.whatsapp}?text=${text}`, "_blank");
  };

  return (
    <>
      <PageHeader title="Contact us" />
      <main className="wrap contact">
        <div>
          <h2>Visit or call</h2>
          <p>{shop.address}</p>
          <p>{shop.hours}</p>
          <p>Email: <a href={`mailto:${shop.email}`}>{shop.email}</a></p>
          <p>WhatsApp: <a href={`https://wa.me/${shop.whatsapp}`} target="_blank" rel="noreferrer">+{shop.whatsapp}</a></p>
        </div>
        <form onSubmit={send}>
          <h2>Send a message</h2>
          <label>Your name
            <input required value={name} onChange={(e) => setName(e.target.value)} />
          </label>
          <label>Message
            <textarea required rows="5" value={message} onChange={(e) => setMessage(e.target.value)} />
          </label>
          <button className="btn" type="submit">Send on WhatsApp</button>
        </form>
      </main>
    </>
  );
}
