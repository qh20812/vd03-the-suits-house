import React, { useEffect } from "react";
import "./NotificationModal.css";

const NotificationModal = ({
  open,
  onClose,
  onGoToCart,
  productName,
  productImageSrc,
  productPrice,
}) => {
  // Auto close after 3 seconds
  useEffect(() => {
    if (open) {
      const timer = setTimeout(() => {
        onClose();
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="notification-modal-overlay">
      <div className="notification-modal">
        <button className="modal-close-btn" onClick={onClose}>
          ✕
        </button>
        
        <div className="modal-content">
          <div className="modal-icon">✓</div>
          <h3 className="modal-title">Đã thêm vào giỏ hàng</h3>
          
          <div className="product-card">
            <img 
              src={productImageSrc} 
              alt={productName} 
              className="modal-product-image"
            />
            <div className="modal-product-info">
              <h4>{productName}</h4>
              <p className="modal-product-price">{productPrice}</p>
            </div>
          </div>
          
          <div className="modal-actions">
            <button className="btn-close-modal" onClick={onClose}>
              Tiếp tục mua sắm
            </button>
            <button 
              className="btn-go-cart"
              onClick={onGoToCart}
            >
              Xem giỏ hàng
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotificationModal;
