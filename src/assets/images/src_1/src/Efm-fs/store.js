// Q4

// import { configureStore } from '@reduxjs/toolkit';
// import Reducer from '../Efm/StagiaireSlice';

// const store = configureStore({
//   reducer: {
//     stagiaire: Reducer,
//   },
// });

// export default store;



import { createStore } from 'redux';
import likeReducer from '../Efm-fs/reducer';

const store = createStore(likeReducer);

export default store;
