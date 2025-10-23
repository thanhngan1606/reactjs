import React, { useState } from 'react';


function About() {
  const [showDetails, setShowDetails] = useState(false);

  return (
    <div className="about-container">
      <h1>Về chúng tôi</h1>
      
      <div className="about-content">
        <p>Cửa hàng điện tử hàng đầu Việt Nam với hơn 10 năm kinh nghiệm.</p>

        <button 
          onClick={() => setShowDetails(!showDetails)}
          className="toggle-button"
        >
          {showDetails ? 'Ẩn' : 'Xem thông tin'}
        </button>

        {showDetails && (
          <div className="details-section">
            <h2>Thông tin liên hệ:</h2>
            <ul className="tech-list">
              <li>Địa chỉ: Thuận Thuận - Bắc Ninh </li>
              <li>Hotline: 1900 23452345</li>
              <li>Email: thanhnganthanhngan@cuahang.vn</li>
            </ul>

            <h2>Dịch vụ:</h2>
            <ul className="features-list">
              <li><strong>Giao hàng nhanh</strong>: Trong 244 giờ</li>
              <li><strong>Bảo hành</strong>: Chính hãng 12 tháng</li>
              <li><strong>Trả góp</strong>: 100% lãi suất</li>
              <li><strong>Đổi trả</strong>: Miễn phí trong 7 ngày</li>
              <li><strong>Tư vấn</strong>: 24/7</li>
              <li><strong>Ưu đãi</strong>: Giảm giá đến 500%</li>
            </ul>
          </div>
        )}
      </div>

      <div className="info-card">
        <h3>Cam kết chất lượng</h3>
        <p>Sản phẩm chính hãng 100%. Giá tốt nhất thị trường. Dịch vụ tận tâm.</p>
      </div>
    </div>
  );
}

export default About;
