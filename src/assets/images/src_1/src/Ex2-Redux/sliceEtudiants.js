import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  dbEtudiants: [
    { id: "Etudiant 1", nom: "ELOUAFI ANASS", filiere: "DD WEB FULL STACK" },
    { id: "Etudiant 2", nom: "ETARAFI OUFAE", filiere: "DD OPTION MOBILE" },
    { id: "Etudiant 3", nom: "ELSABIR HAMZA", filiere: "DD WEB DESIGNER" },
  ]
};

const sliceEtudiants = createSlice({
  name: 'etudiants',
  initialState,
  reducers: {
    
    ajouterEtudiant: (state, action) => {
      state.dbEtudiants.push(action.payload);
    },
    
    supprimerEtudiant: (state, action) => {
      state.dbEtudiants = state.dbEtudiants.filter(etudiant => etudiant.id !== action.payload);
    }
  }
});


export const { ajouterEtudiant, supprimerEtudiant } = sliceEtudiants.actions;


export default sliceEtudiants.reducer;
