import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "../redux/store";
import { removerContato, Contact } from "../redux/contactsSlice";
import styled from "styled-components";

const List = styled.ul`
  list-style: none;
  padding: 0;
`;

const Item = styled.li`
  display: flex;
  justify-content: space-between;
  padding: 8px;
  border: 1px solid orange;
  border-radius: 4px;
  margin-bottom: 8px;
`;

const Button = styled.button`
  background-color: orange;
  color: #fff;
  border: none;
  padding: 4px 8px;
  border-radius: 4px;
  cursor: pointer;
  margin-left: 4px;

  &:hover {
    background-color: darkorange;
  }
`;

interface Props {
  setEditingContact: (contact: Contact) => void;
}

export default function ContactList({ setEditingContact }: Props) {
  const contatos = useSelector((state: RootState) => state.contacts.contatos);
  const dispatch = useDispatch();

  return (
    <List>
      {contatos.map((c) => (
        <Item key={c.id}>
          <span>
            {c.nome} - {c.email} - {c.telefone}
          </span>
          <div>
            <Button onClick={() => setEditingContact(c)}>Editar</Button>
            <Button onClick={() => dispatch(removerContato(c.id))}>
              Remover
            </Button>
          </div>
        </Item>
      ))}
    </List>
  );
}
