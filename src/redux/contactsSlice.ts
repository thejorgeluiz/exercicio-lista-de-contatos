import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type Contact = {
  id: string;
  nome: string;
  email: string;
  telefone: string;
};

type ContactsState = {
  contatos: Contact[];
};

const initialState: ContactsState = {
  contatos: [],
};

export const contactsSlice = createSlice({
  name: "contacts",
  initialState,
  reducers: {
    adicionarContato: (state, action: PayloadAction<Contact>) => {
      state.contatos.push(action.payload);
    },
    removerContato: (state, action: PayloadAction<string>) => {
      state.contatos = state.contatos.filter((c) => c.id !== action.payload);
    },
    editarContato: (state, action: PayloadAction<Contact>) => {
      const index = state.contatos.findIndex((c) => c.id === action.payload.id);
      if (index >= 0) state.contatos[index] = action.payload;
    },
  },
});

export const { adicionarContato, removerContato, editarContato } =
  contactsSlice.actions;
export default contactsSlice.reducer;
