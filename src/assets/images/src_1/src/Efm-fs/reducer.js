const initialState = [
    { likes: 0 },
    { likes: 0 },
    { likes: 0 }
  ];
  
  const likeReducer = (state = initialState, action) => {
    switch (action.type) {
      case 'INCREMENT_LIKE':
        const newState = [...state];
        newState[action.payload].likes += 1;
        return newState;
      default:
        return state;
    }
  };
  
  export default likeReducer;
  