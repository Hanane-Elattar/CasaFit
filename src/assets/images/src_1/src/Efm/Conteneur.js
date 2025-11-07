import React from 'react';
import styled from 'styled-components';


const StyledConteneur = styled.div`
  width: 75%;
  background-color: grey;
  border: 2px solid black;
  padding: 20px;
  margin: 0 auto;
  text-align: center;
  
  `;

function Conteneur() {
  return (
    <StyledConteneur>
      <h1>Good Morning!</h1>
    </StyledConteneur>
  );
}

export default Conteneur;
