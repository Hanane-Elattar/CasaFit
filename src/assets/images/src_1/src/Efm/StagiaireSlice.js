//Q6

import { createSlice } from '@reduxjs/toolkit';

const stagiaireSlice = createSlice({
  name: 'stagiaire',
  initialState: {
    liste: [],
  },
  reducers: {
    ajouterStagiaire: (state, action) => {
      state.liste.push(action.payload);
    },
  },
});

export const { ajouterStagiaire } = stagiaireSlice.actions;
export default stagiaireSlice.reducer;