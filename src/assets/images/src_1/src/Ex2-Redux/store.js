import { configureStore } from '@reduxjs/toolkit';
import sliceEtudiants from './sliceEtudiants';

const store = configureStore({
  reducer: {
    etudiants: sliceEtudiants
  }
});

export default store;
