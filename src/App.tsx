import React, { useState } from "react";
import ContactForm from "./components/ContactForm";
import ContactList from "./components/ContactList";
import { Contact } from "./redux/contactsSlice";
import styled from "styled-components";

const Container = styled.div`
  max-width: 500px;
  margin: 40px auto;
  font-family: sans-serif;
`;

export default function App() {
  const [editingContact, setEditingContact] = useState<Contact | null>(null);

  return (
    <Container>
      <h1>Lista de Contatos</h1>
      <ContactForm
        editingContact={editingContact}
        setEditingContact={setEditingContact}
      />
      <ContactList setEditingContact={setEditingContact} />
    </Container>
  );
}
