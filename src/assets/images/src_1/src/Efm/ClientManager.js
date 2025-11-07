import React, { useState } from 'react';
// import Conteneur from './Conteneur';
import './ClientManager.css';

const clientsData = [
  { id: 1, name: 'Client 1', email: 'client1@example.com' },
  { id: 2, name: 'Client 2', email: 'client2@example.com' },
  { id: 3, name: 'Client 3', email: 'client3@example.com' },
];

function ClientManager() {
  const [clients, setClients] = useState(clientsData);
  const [newClientName, setNewClientName] = useState('');
  const [newClientEmail, setNewClientEmail] = useState('');

  const addClient = (name, email) => {
    if (name && email) {
      const newClientObj = {
        id: clients.length + 1,
        name: name,
        email: email,
      };
      setClients([...clients, newClientObj]);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    addClient(newClientName, newClientEmail);
    setNewClientName('');
    setNewClientEmail('');
  };

  return (
    // <Conteneur>
      <div className="client-manager">
        <h2>Gestion des Clients</h2>
        <ul>
          {clients.map(client => (
            <li key={client.id}>
              {client.name} - {client.email}
            </li>
          ))}
        </ul>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            value={newClientName}
            onChange={(e) => setNewClientName(e.target.value)}
            placeholder="Nom du client"
            required
          />
          <input
            type="email"
            value={newClientEmail}
            onChange={(e) => setNewClientEmail(e.target.value)}
            placeholder="Email du client"
            required
          />
          <button type="submit">Ajouter un client</button>
        </form>
      </div>
    
  );
}

export default ClientManager;
