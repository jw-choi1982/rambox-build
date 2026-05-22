import React, { createContext, useState, useContext, useCallback } from 'react';
import { items } from '../data/items';

const RamboxContext = createContext();

export const useRambox = () => useContext(RamboxContext);

export const RamboxProvider = ({ children }) => {
  const [points, setPoints] = useState(50000); // Starting points
  const [tickets, setTickets] = useState(0); // Combination tickets
  const [inventory, setInventory] = useState([]); // User's items
  const [lastDrop, setLastDrop] = useState(null);

  // Core Drop Logic
  const getBoxDrop = (boxPrice) => {
    const validItems = items.filter(item => item.price >= boxPrice);
    const randomIndex = Math.floor(Math.random() * validItems.length);
    return { ...validItems[randomIndex], instanceId: Date.now() + Math.random(), status: 'available' };
  };

  const buyBox = (price) => {
    if (points >= price) {
      setPoints(prev => prev - price);
      const drop = getBoxDrop(price);
      setInventory(prev => [...prev, drop]);
      setLastDrop(drop);
      return drop;
    }
    return null;
  };

  const useTicket = (boxPrice) => {
    if (tickets >= 1) {
      setTickets(prev => prev - 1);
      const drop = getBoxDrop(boxPrice);
      setInventory(prev => [...prev, drop]);
      setLastDrop(drop);
      return drop;
    }
    return null;
  };

  const requestShipping = (instanceId, shippingInfo) => {
    setInventory(prev => prev.map(item => 
      item.instanceId === instanceId ? { ...item, status: 'shipping_requested', shippingInfo } : item
    ));
  };

  const combineItems = (selectedIds) => {
    if (selectedIds.length !== 3) return false;
    
    // Remove selected items
    setInventory(prev => prev.filter(item => !selectedIds.includes(item.instanceId)));
    
    // Base 1 ticket
    let ticketsEarned = 1;
    
    // 60% chance for an extra ticket
    const bonus = Math.random() < 0.6;
    if (bonus) {
      ticketsEarned += 1;
    }
    
    setTickets(prev => prev + ticketsEarned);
    return ticketsEarned;
  };

  return (
    <RamboxContext.Provider value={{
      points, tickets, inventory, lastDrop, setLastDrop,
      buyBox, useTicket, requestShipping, combineItems
    }}>
      {children}
    </RamboxContext.Provider>
  );
};
