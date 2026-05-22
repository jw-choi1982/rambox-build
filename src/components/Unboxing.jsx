import React, { useState, useEffect } from 'react';
import { useRambox } from '../context/RamboxContext';

const Unboxing = () => {
  const { lastDrop, setLastDrop } = useRambox();
  const [isRevealed, setIsRevealed] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsRevealed(true);
    }, 1500); // 1.5s shake animation
    return () => clearTimeout(timer);
  }, []);

  if (!lastDrop) return null;

  return (
    <div className="unboxing-overlay">
      {!isRevealed ? (
        <div className="box-animation">🎁</div>
      ) : (
        <div className="result-card">
          <h2>축하합니다!</h2>
          <img src={lastDrop.image} alt={lastDrop.name} style={{ width: '150px', borderRadius: '10px' }} />
          <h3>{lastDrop.name}</h3>
          <p>{lastDrop.price.toLocaleString()}원 상당</p>
          <button className="btn" onClick={() => setLastDrop(null)}>확인</button>
        </div>
      )}
    </div>
  );
};

export default Unboxing;
