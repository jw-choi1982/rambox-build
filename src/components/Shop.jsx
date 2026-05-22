import React from 'react';
import { useRambox } from '../context/RamboxContext';

const Shop = () => {
  const { buyBox, points, tickets, useTicket } = useRambox();

  const handleBuy = (price) => {
    if (points < price) {
      alert('포인트가 부족합니다!');
      return;
    }
    buyBox(price);
  };

  const handleUseTicket = (price) => {
    if (tickets < 1) {
      alert('교환권이 없습니다!');
      return;
    }
    useTicket(price);
  };

  return (
    <div className="shop-grid">
      <div className="box-card standard" onClick={() => handleBuy(5000)}>
        <div className="box-icon">📦</div>
        <h3>스탠다드 박스</h3>
        <p>5,000원 이상 보장</p>
        <div className="box-price">5,000 P</div>
        {tickets > 0 && (
          <button className="btn btn-secondary" onClick={(e) => { e.stopPropagation(); handleUseTicket(5000); }}>
            교환권 사용
          </button>
        )}
      </div>

      <div className="box-card premium" onClick={() => handleBuy(10000)}>
        <div className="box-icon">🎁</div>
        <h3>프리미엄 박스</h3>
        <p>10,000원 이상 보장</p>
        <div className="box-price">10,000 P</div>
        {tickets > 0 && (
          <button className="btn btn-secondary" onClick={(e) => { e.stopPropagation(); handleUseTicket(10000); }}>
            교환권 사용
          </button>
        )}
      </div>
    </div>
  );
};

export default Shop;
