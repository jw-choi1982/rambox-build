import React, { useState } from 'react';
import { useRambox } from '../context/RamboxContext';

const CombinationLab = () => {
  const { inventory, combineItems } = useRambox();
  const [selectedIds, setSelectedIds] = useState([]);
  const [result, setResult] = useState(null);

  const toggleSelect = (instanceId) => {
    if (selectedIds.includes(instanceId)) {
      setSelectedIds(prev => prev.filter(id => id !== instanceId));
    } else if (selectedIds.length < 3) {
      setSelectedIds(prev => [...prev, instanceId]);
    }
  };

  const handleCombine = () => {
    if (selectedIds.length !== 3) return;
    
    const earned = combineItems(selectedIds);
    setResult(earned);
    setSelectedIds([]);
  };

  const availableItems = inventory.filter(item => item.status === 'available');

  return (
    <div style={{ padding: '15px' }}>
      <div style={{ textAlign: 'center', marginBottom: '20px' }}>
        <h3>🛠️ 아이템 결합소</h3>
        <p>아이템 3개를 결합하여 랜덤박스 교환권을 획득하세요!</p>
        <p style={{ fontSize: '0.8rem', color: '#666' }}>
          (1장 100% 지급 / 2장 60% 확률 지급)
        </p>
      </div>

      <div className="lab-slots">
        {[0, 1, 2].map(i => {
          const item = availableItems.find(it => it.instanceId === selectedIds[i]);
          return (
            <div key={i} className="slot">
              {item ? (
                <img src={item.image} alt="selected" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '8px' }} onClick={() => toggleSelect(item.instanceId)} />
              ) : (
                <span style={{ fontSize: '2rem', color: '#ccc' }}>+</span>
              )}
            </div>
          );
        })}
      </div>

      <div style={{ textAlign: 'center', margin: '20px' }}>
        <button 
          className="btn btn-success" 
          disabled={selectedIds.length !== 3}
          style={{ width: '200px', opacity: selectedIds.length === 3 ? 1 : 0.5 }}
          onClick={handleCombine}
        >
          결합하기
        </button>
      </div>

      <h4>재료 선택 ({availableItems.length})</h4>
      <div className="inventory-grid">
        {availableItems.map(item => (
          <div 
            key={item.instanceId} 
            className={`item-card ${selectedIds.includes(item.instanceId) ? 'selected' : ''}`}
            onClick={() => toggleSelect(item.instanceId)}
          >
            <img src={item.image} alt={item.name} />
            <div className="item-info">
              <div className="item-name">{item.name}</div>
            </div>
          </div>
        ))}
      </div>

      {result !== null && (
        <div className="unboxing-overlay">
          <div className="result-card">
            <div style={{ fontSize: '3rem' }}>🎫</div>
            <h2>결합 성공!</h2>
            <p>랜덤박스 교환권을 <strong>{result}장</strong> 획득했습니다.</p>
            {result === 2 && <p style={{ color: 'var(--gold)', fontWeight: 'bold' }}>✨ 60% 확률 보너스 당첨! ✨</p>}
            <button className="btn" onClick={() => setResult(null)}>확인</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CombinationLab;
