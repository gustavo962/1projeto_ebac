import { useState } from "react";
import { useDispatch } from "react-redux";
import { addContact } from "../store/contactsSlice";

function ContactForm() {
  const dispatch = useDispatch();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  const add = (e) => {
    e.preventDefault();

    dispatch(
      addContact({
        id: Date.now(),
        fullName,
        email,
        phone,
      })
    );

    setFullName("");
    setEmail("");
    setPhone("");
  };

  return (
    <form onSubmit={add}>
      <input
        type="text"
        placeholder="Nome completo"
        value={fullName}
        onChange={(e) => setFullName(e.target.value)}
      />

      <input
        type="email"
        placeholder="E-mail"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="text"
        placeholder="Telefone"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
      />

      <button type="submit">Adicionar</button>
    </form>
  );
}

export default ContactForm;