import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { products } from "../data";
import NotificationModal from "../components/Notification/NotificationModal";
import "./ProductsPage.css";

const ProductsPage = ({ addToCart }) => {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalProduct, setModalProduct] = useState(null);
  const navigate = useNavigate();

  const handleAddToCart = (product) => {
    addToCart(product);
    setModalProduct(product);
    setModalOpen(true);
  };

  const handleGoToCart = () => {
    setModalOpen(false);
    navigate("/cart");
  };

  return (
    <div className="products-page">
      <div className="breadcrumb">
        <p>
          Trang Chủ / <b>Nhà Suits</b>
        </p>
      </div>
      <div className="products">
        {products.map((product) => (
          <div key={product.id} className="product">
            <Link to={`/products/${product.id}`}>
              <img src={product.imageUrl} alt={product.name} />
            </Link>
            <h4>{product.name}</h4>
            <p>{product.price.toLocaleString("vi-VN")} VNĐ</p>
            <div className="product-details">
              <button onClick={() => handleAddToCart(product)}>
                Thêm vào giỏ hàng
              </button>
            </div>
          </div>
        ))}
      </div>

      {modalProduct && (
        <NotificationModal
          open={modalOpen}
          onClose={() => setModalOpen(false)}
          onGoToCart={handleGoToCart}
          productName={modalProduct.name}
          productImageSrc={modalProduct.imageUrl}
          productPrice={modalProduct.price.toLocaleString("vi-VN") + " VNĐ"}
        />
      )}
    </div>
  );
};

export default ProductsPage;
