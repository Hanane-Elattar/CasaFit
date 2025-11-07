// import React from 'react';
// import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom';
// import ClientManager from './Efm/ClientManager';
// import Accueil from './Efm/Accueil';
// import './App.css';
// import Conteneur from './Efm/Conteneur';

// function App() {
//   return (
//     // <Conteneur />
//     <Router>
//       <div>
//         <nav>
//           <ul>
//             <li><Link to="/">Accueil</Link></li>
//             <li><Link to="/client-manager">Gestion des Clients</Link></li>
//           </ul>
//         </nav>
//         <Routes>
//           <Route path="/" element={<Accueil />} />
//           <Route path="/client-manager" element={<ClientManager />} />
//         </Routes>
//       </div>
//     </Router>
//   );
// }

// export default App;


// Q12

// import React from 'react';
// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// import Header from './Efm/Header';
// import ListStagiaire from './Efm/ListStagiaire';
// import AddStagiaire from './Efm/AddStagiaire';
// import DetailStagiaire from './Efm/DetailStagiaire';

// function App() {
//   return (
//     <Router>
//       <Header />
//       <Routes>
//         <Route path="/" element={<ListStagiaire />} />
//         <Route path="/add" element={<AddStagiaire />} />
//         <Route path="/:nom" element={<DetailStagiaire />} />
//       </Routes>
//     </Router>
//   );
// }

// export default App;

// import React, { useState } from 'react';
// import './App.css';

// const App = () => {
//   const [taille, setTaille] = useState('');
//   const [sexe, setSexe] = useState('homme');
//   const [poidsIdeal, setPoidsIdeal] = useState('');
//   const [errorMessage, setErrorMessage] = useState('');
//   const [image, setImage] = useState('homme.png');

//   const handleChangeImage = (sexe) => {
//     if (sexe === 'homme') {
//       setImage('homme.png');
//     } else {
//       setImage('femme.png');
//     }
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     if (!Number.isInteger(Number(taille))) {
//       setErrorMessage("La taille doit être un entier.");
//     } else if (taille < 150) {
//       setErrorMessage("La taille doit être supérieure ou égale à 150 cm.");
//     } else {
//       setErrorMessage('');
//       let poids;
//       if (sexe === 'homme') {
//         poids = taille - 100 - (taille - 150) / 4;
//       } else {
//         poids = taille - 100 - (taille - 150) / 2.5;
//       }
//       setPoidsIdeal(poids.toFixed(2));
//     }
//   };

//   return (
//     <div>

//       <form onSubmit={handleSubmit}>
//         <div>
//           <label htmlFor="taille">Votre taille (en cm) :</label>
//           <input
//             type="text"
//             id="taille"
//             value={taille}
//             onChange={(e) => setTaille(e.target.value)}
//             placeholder="Entrez votre taille"
//           />
//         </div>

//         <div>
//           <label htmlFor="sexe">Sexe :</label>
//           <select
//             id="sexe"
//             value={sexe}
//             onChange={(e) => {
//               setSexe(e.target.value);
//               handleChangeImage(e.target.value);
//             }}
//           >
//             <option value="homme">Homme</option>
//             <option value="femme">Femme</option>
//           </select>
//         </div>

//         <button type="submit">Calculer le poids idéal</button>
//       </form>

//       {errorMessage && <p style={{ color: 'red' }}>{errorMessage}</p>}

//       {poidsIdeal && <p>Votre poids idéal est : {poidsIdeal} kg</p>}

//       <div>
//         <img src={image} alt={sexe} style={{ width: '200px', height: 'auto' }} />
//       </div>
//     </div>
//   );
// };

// export default App;


// Q1

// import React from 'react';
// import { useDispatch, useSelector } from 'react-redux';
// import { incrementLike } from './Efm-fs/actions';
// import BookCard from './Efm-fs/BookCard';
// import './App.css';
// import CovidStats from './Efm-fs/CovidStats';

// const App = () => {
//   const books = [
//     {
//       titre: "RESTful Java Web Services",
//       Auteur: "David Lu",
//       Edition: "Packt",
//       poster: "https://images-na.ssl-images-amazon.com/images/I/41wMPmdi2YL.jpg",
//     },
//     {
//       titre: "REST API Development with Node.js",
//       Auteur: "Fernando Daglio",
//       Edition: "Apress",
//       poster: "https://images-na.ssl-images-amazon.com/images/I/51G-fEWLxuL.jpg",
//     },
//     {
//       titre: "RESTful Web Services Cookbook",
//       Auteur: "Subbu Allamarju",
//       Edition: "OREILLY",
//       poster: "https://media.s-bol.com/BxVLm9Dpwy2/550x721.jpg",
//     }
//   ];

//   return (
//     <div>
//       <h1>Liste des livres</h1>
//       <div className="book-list">
//         {books.map((book, index) => (
//           <BookCard key={index} index={index} book={book} />
          
//         ))}
//       </div>
//       <CovidStats/>
//     </div>
//   );
// };

// export default App;

// import React from 'react';
// import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
// import ListeStagiaire from './Efm-FM/ListeStagiaire';
// import AjouterStagiaire from './Efm-FM/AjouterStagiaire';
// import Menu from './Efm-FM/Menu';

// function App() {
//   return (
//     <Router>
//       <Menu />

//       <Routes>
//         <Route path="/" element={<ListeStagiaire />} />
//         <Route path="/ajouter" element={<AjouterStagiaire />} />
//       </Routes>
//     </Router>
//   );
// }

// export default App;



// import React from 'react';
// import ListeEtudiants from './Ex2-Redux/ListeEtudiants';
// import AjouterEtudiant from './Ex2-Redux/AjouterEtudiant';

// function App() {
//   return (
//     <div>
//       <h1>Gestion des Etudiants</h1>
//       <AjouterEtudiant />
//       <ListeEtudiants />
//     </div>
//   );
// }

// export default App;



import React from 'react';
import ListArticle from './Efm-Sud/ListArticle';
import AddArticle from './Efm-Sud/AddArticle';

const App = () => {
  return (
    <div>
      <h1>Gestion des Articles</h1>
      <AddArticle />
      <ListArticle />
    </div>
  );
};

export default App;




