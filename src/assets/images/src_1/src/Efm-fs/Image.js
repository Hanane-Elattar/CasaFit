// Q-a
import React, { useState } from 'react';

const Image = () => {

  const [image, setImage] = useState('homme.png');

  const handleChangeImage = (imageName) => {
    setImage(imageName);
  };

  return (
    <div>
      <img src={image} alt="Image" />
      <button onClick={() => handleChangeImage('homme.png')}>Home</button>
      <button onClick={() => handleChangeImage('femme.png')}>Femme</button>
    </div>
  );
};

export default Image;
