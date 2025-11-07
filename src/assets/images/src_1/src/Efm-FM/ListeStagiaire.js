import React, { useState } from 'react';
import AjouterStagiaire from './AjouterStagiaire';
import RechercheStagiaire from './RechercheStagiaire'; 
import './Liste.css';
import Menu from './Menu';

function ListeStagiaire() {
    const [listStagiaires, setListStagiaires] = useState([
        { nom: "CHAKIRI", prenom: "Laila", Ville: "Fes", Fil: "Web et full stack", photo: "https://lpabibliotecas.com/wp-content/uploads/2022/12/internet-y-ofi.jpg" },
        { nom: "OUAFI", prenom: "Aanss", Ville: "Tanger", Fil: "Web designer", photo: "https://projetogauss.org/wp-content/uploads/2022/06/shining-pose-using-holding-rugby-ball-1.jpg" },
        { nom: "BADRAOUI", prenom: "Ikram", Ville: "Meknes", Fil: "Dev Mobile", photo: "https://www.schreiner-group.com/fileadmin/assets/company/career/karriere-uebersicht-1-2.jpg" },
        { nom: "NACIRI", prenom: "Hassan", Ville: "Casablanca", Fil: "Web et full stack", photo: "https://www.cse-guide.fr/medias/2019/01/droit-du-stagiaire-alternant-1.jpeg" }
    ]);

    const [searchTerm, setSearchTerm] = useState(""); 

    const ajouterStagiaire = (nouveauStagiaire) => {
        setListStagiaires([...listStagiaires, nouveauStagiaire]);
    };

    const supprimerStagiaire = (index) => {
        const updatedStagiaires = listStagiaires.filter((_, i) => i !== index);
        setListStagiaires(updatedStagiaires);
    };

    const filteredStagiaires = listStagiaires.filter(stagiaire =>
        stagiaire.nom.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="container">
            <AjouterStagiaire ajouterStagiaire={ajouterStagiaire} />
            <RechercheStagiaire searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
            <h1>Liste des Stagiaires</h1>
            <div className="stagiaire-list">
                {filteredStagiaires.map((stagiaire, index) => (
                    <div key={index} className="stagiaire-card">
                        <img className="stagiaire-photo" src={stagiaire.photo} alt={`${stagiaire.nom} ${stagiaire.prenom}`} />
                        <div className="stagiaire-info">
                            <p><strong>Nom :</strong> {stagiaire.nom}</p>
                            <p><strong>Prénom :</strong> {stagiaire.prenom}</p>
                            <p><strong>Ville :</strong> {stagiaire.Ville}</p>
                            <p><strong>Filière :</strong> {stagiaire.Fil}</p>
                            <button className="supprimer-btn" onClick={() => supprimerStagiaire(index)}>Supprimer</button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default ListeStagiaire;
