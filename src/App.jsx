import React, { useState } from 'react';
import './App.css';
import { useRambox } from './context/RamboxContext';
import Shop from './components/Shop';
import Inventory from './components/Inventory';
import CombinationLab from './components/CombinationLab';
import Unboxing from './components/Unboxing';

function App() {
  const { points, tickets, lastDrop } = useRambox();
  const [activeTab, setActiveTab] = useState('shop');

  return (
    <div className="app-container">
      <header>
        <div className="status-bar">
          <span>📦 Rambox</span>
          <div>
            <span style={{ marginRight: '15px' }}>💰 {points.toLocaleString()}P</span>
            <span>🎫 {tickets}장</span>
          </div>
        </div>
        <div className="nav-tabs">
          <button 
            className={activeTab === 'shop' ? 'active' : ''} 
            onClick={() => setActiveTab('shop')}
          >
            상점
          </button>
          <button 
            className={activeTab === 'inventory' ? 'active' : ''} 
            onClick={() => setActiveTab('inventory')}
          >
            보관함
          </button>
          <button 
            className={activeTab === 'lab' ? 'active' : ''} 
            onClick={() => setActiveTab('lab')}
          >
            결합소
          </button>
        </div>
      </header>

      <main>
        {activeTab === 'shop' && <Shop />}
        {activeTab === 'inventory' && <Inventory />}
        {activeTab === 'lab' && <CombinationLab />}
      </main>

      {lastDrop && <Unboxing />}
    </div>
  );
}

export default App;
