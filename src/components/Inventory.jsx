import React, { useState } from 'react';
import { useRambox } from '../context/RamboxContext';

const Inventory = () => {
  const { inventory, requestShipping } = useRambox();
  const [selectedItem, setSelectedItem] = useState(null);
  const [shippingForm, setShippingForm] = useState({ name: '', phone: '', address: '' });

  const handleShipRequest = (e) => {
    e.preventDefault();
    if (!shippingForm.name || !shippingForm.phone || !shippingForm.address) {
      alert('모든 정보를 입력해주세요.');
      return;
    }
    requestShipping(selectedItem.instanceId, shippingForm);
    setSelectedItem(null);
    setShippingForm({ name: '', phone: '', address: '' });
    alert('배송 요청이 완료되었습니다!');
  };

  return (
    <div style={{ padding: '15px' }}>
      <h3>내 보관함 ({inventory.length})</h3>
      
      {inventory.length === 0 ? (
        <p style={{ textAlign: 'center', marginTop: '50px', color: '#888' }}>
          보관함이 비어있습니다. 박스를 열어보세요!
        </p>
      ) : (
        <div className="inventory-grid">
          {inventory.map((item) => (
            <div key={item.instanceId} className="item-card">
              <img src={item.image} alt={item.name} />
              <div className="item-info">
                <div className="item-name">{item.name}</div>
                {item.status === 'available' ? (
                  <button className="btn btn-success" style={{ fontSize: '0.7rem', padding: '5px' }} onClick={() => setSelectedItem(item)}>
                    배송 요청
                  </button>
                ) : (
                  <span style={{ color: 'var(--primary)', fontWeight: 'bold', fontSize: '0.7rem' }}>배송중</span>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {selectedItem && (
        <div className="unboxing-overlay">
          <div className="result-card">
            <h3>배송 정보 입력</h3>
            <p>{selectedItem.name}</p>
            <form onSubmit={handleShipRequest} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <input 
                type="text" 
                placeholder="받으실 분 성함" 
                value={shippingForm.name}
                onChange={(e) => setShippingForm({...shippingForm, name: e.target.value})}
                style={{ padding: '10px', borderRadius: '5px', border: '1px solid #ddd' }}
              />
              <input 
                type="text" 
                placeholder="연락처" 
                value={shippingForm.phone}
                onChange={(e) => setShippingForm({...shippingForm, phone: e.target.value})}
                style={{ padding: '10px', borderRadius: '5px', border: '1px solid #ddd' }}
              />
              <input 
                type="text" 
                placeholder="주소" 
                value={shippingForm.address}
                onChange={(e) => setShippingForm({...shippingForm, address: e.target.value})}
                style={{ padding: '10px', borderRadius: '5px', border: '1px solid #ddd' }}
              />
              <div style={{ display: 'flex', gap: '10px' }}>
                <button type="submit" className="btn btn-success" style={{ flex: 1 }}>요청하기</button>
                <button type="button" className="btn btn-secondary" style={{ flex: 1 }} onClick={() => setSelectedItem(null)}>취소</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Inventory;
