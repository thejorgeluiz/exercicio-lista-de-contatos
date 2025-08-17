import React, { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import {
  adicionarContato,
  editarContato,
  Contact,
} from "../redux/contactsSlice";
import styled from "styled-components";
import { v4 as uuid } from "uuid";

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 16px;
`;

const Input = styled.input`
  padding: 8px;
  border: 2px solid orange;
  border-radius: 4px;
`;

const Button = styled.button`
  padding: 8px;
  background-color: orange;
  color: #fff;
  border: none;
  border-radius: 4px;
  cursor: pointer;

  &:hover {
    background-color: darkorange;
  }
`;

interface Props {
  editingContact: Contact | null;
  setEditingContact: (contact: Contact | null) => void;
}

export default function ContactForm({
  editingContact,
  setEditingContact,
}: Props) {
  const dispatch = useDispatch();
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [telefone, setTelefone] = useState("");

  useEffect(() => {
    if (editingContact) {
      setNome(editingContact.nome);
      setEmail(editingContact.email);
      setTelefone(editingContact.telefone);
    }
  }, [editingContact]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nome || !email || !telefone) return;

    if (editingContact) {
      dispatch(
        editarContato({
          id: editingContact.id,
          nome,
          email,
          telefone,
        }),
      );
      setEditingContact(null);
    } else {
      dispatch(
        adicionarContato({
          id: uuid(),
          nome,
          email,
          telefone,
        }),
      );
    }

    setNome("");
    setEmail("");
    setTelefone("");
  };

  return (
    <Form onSubmit={handleSubmit}>
      <Input
        placeholder="Nome completo"
        value={nome}
        onChange={(e) => setNome(e.target.value)}
      />
      <Input
        placeholder="E-mail"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <Input
        placeholder="Telefone"
        value={telefone}
        onChange={(e) => setTelefone(e.target.value)}
      />
      <Button type="submit">
        {editingContact ? "Salvar" : "Adicionar Contato"}
      </Button>
    </Form>
  );
}
