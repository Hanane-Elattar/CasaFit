export const addArticle = (article) => {
    return {
      type: 'ADD_ARTICLE',
      payload: article,
    };
  };
  
  export const deleteArticle = (id) => {
    return {
      type: 'DELETE_ARTICLE',
      payload: id,
    };
  };