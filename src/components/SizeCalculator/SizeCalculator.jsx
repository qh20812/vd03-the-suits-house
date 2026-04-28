import React, { useState } from 'react';

const SizeCalculator = () => {
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [size, setSize] = useState(null);

  const calculateSize = () => {
    const h = parseInt(height);
    const w = parseInt(weight);

    if (!h || !w) {
      setSize('Vui lòng nhập đủ chiều cao và cân nặng');
      return;
    }

    if (h < 160 || w < 50) setSize('Size S');
    else if (h <= 168 && w <= 60) setSize('Size M');
    else if (h <= 175 && w <= 70) setSize('Size L');
    else if (h <= 180 && w <= 80) setSize('Size XL');
    else setSize('Size XXL (Hoặc sử dụng dịch vụ may đo)');
  };

  return (
    <div className="size-calculator">
      <h3>Tư Vấn Chọn Size Suit</h3>
      <input 
        type="number" 
        placeholder="Chiều cao (cm)" 
        value={height} 
        onChange={(e) => setHeight(e.target.value)} 
      />
      <input 
        type="number" 
        placeholder="Cân nặng (kg)" 
        value={weight} 
        onChange={(e) => setWeight(e.target.value)} 
      />
      <button onClick={calculateSize}>Tìm Size Phù Hợp</button>
      
      {size && (
        <p style={{ marginTop: '15px', fontWeight: 'bold', color: '#BA8F44', fontSize: '18px' }}>
          Gợi ý của bạn: {size}
        </p>
      )}
    </div>
  );
};

export default SizeCalculator;