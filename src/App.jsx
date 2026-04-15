import React, { useState } from 'react';
import './App.css';

const ApartmentCard = ({ title, price, location, image }) => (
  <div className="card" style={{ backgroundImage: `url(${image})` }}>
    <div className="card-overlay">
      <div className="card-content">
        <h3>{title}</h3>
        <p className="price"><span>R$ {price}</span> /Mês</p>
        <p className="location">{location}</p>
        <div className="card-footer">
          <button className="btn-take-look animated-btn">Dar uma olhada</button>
          <div className="bookmark-icon">🔖</div>
        </div>
      </div>
    </div>
  </div>
);

function App() {
  const [activeTab, setActiveTab] = useState('Recomendado');

  const apartments = [
    {
      id: 1,
      title: 'Beleza Torcida',
      price: '18.000',
      location: 'Rua das Palmeiras, 123',
      image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=400&q=80'
    },
    {
      id: 2,
      title: 'Vila Luxo Bananza',
      price: '32.000',
      location: 'Avenida das Américas, 456',
      image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=400&q=80' 
    }
  ];

  return (
    <div className="mobile-container">
      <header className="header">
        <div className="header-top">
          <h1>Encontre<br />Apartamentos</h1>
          <div className="filter-button animated-btn">
            <span>⚙️</span>
          </div>
        </div>

        <nav className="tabs">
          {['Recomendado', 'Novo', 'Próximo'].map(tab => (
            <button 
              key={tab} 
              className={activeTab === tab ? 'active' : ''}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
              {activeTab === tab && <div className="dot"></div>}
            </button>
          ))}
        </nav>
      </header>

      <main className="content cards-grid">
        {apartments.map(apt => (
          <ApartmentCard key={apt.id} {...apt} />
        ))}
      </main>

      <footer className="bottom-nav">
        <div className="nav-item logo-brand">✴ Moradia</div>
        <div className="nav-item active-nav animated-icon">🖼️</div>
        <div className="nav-item animated-icon">💬</div>
        <div className="nav-item animated-icon">🔖</div>
      </footer>
    </div>
  );
}

export default App;