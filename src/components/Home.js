import React from 'react';


function Home() {
  const products = [
    { id: 1, name: 'Laptop Dell', price: '15.000.000đ' },
    { id: 2, name: 'iPhone 15 Pro', price: '28.000.000đ' },
    { id: 3, name: 'Tai nghe AirPods', price: '5.000.000đ' },
    { id: 4, name: 'Bàn phím cơ', price: '2.500.000đ' },
    { id: 5, name: 'Chuột gaming', price: '1.200.000đ' },
    { id: 6, name: 'Màn hình 27 inch', price: '6.500.000đ' }
  ];

  return (
    <div className="home-container">
      <div className="welcome-card">  
        <h1>Cửa hàng Điện tử của Ngân</h1>
        <p className="subtitle">Sản phẩm công nghệ chất lượng cao</p>
      </div>
      
      <div className="features-section">
        <h2>Sản phẩm nổi bật:</h2>
        <div className="features-grid">
          {products.map(product => (
            <div key={product.id} className="feature-card">
              <h3>{product.name}</h3>
              <p>{product.price}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Home;

