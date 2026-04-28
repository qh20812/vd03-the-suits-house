import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { IconButton, Button, Typography, Box } from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import "./CartPage.css";

const CartPage = ({ cart, updateCart }) => {
  const [selectedItems, setSelectedItems] = useState([]);
  const [selectAll, setSelectAll] = useState(false); // State for "Select All"
  const navigate = useNavigate();

  const handleQuantityChange = (index, delta) => {
    const newCart = [...cart];
    newCart[index].quantity += delta;
    if (newCart[index].quantity < 1) {
      newCart[index].quantity = 1;
    }
    updateCart(newCart);
  };

  const handleSelectItem = (index) => {
    setSelectedItems((prevSelectedItems) =>
      prevSelectedItems.includes(index)
        ? prevSelectedItems.filter((i) => i !== index)
        : [...prevSelectedItems, index],
    );
  };

  const handleSelectAll = () => {
    if (selectAll) {
      setSelectedItems([]);
    } else {
      setSelectedItems(cart.map((_, index) => index));
    }
    setSelectAll(!selectAll);
  };

  const handleDeleteItem = (index) => {
    const newCart = cart.filter((_, i) => i !== index);
    updateCart(newCart);
    setSelectedItems(selectedItems.filter((i) => i !== index));
  };

  const calculateTotal = () => {
    return selectedItems.reduce((total, index) => {
      const item = cart[index];
      if (!item) return total;
      const price = parseFloat(item.price);
      const quantity = parseInt(item.quantity, 10);
      if (isNaN(price) || isNaN(quantity)) return total;
      return total + price * quantity;
    }, 0);
  };

  const calculateTotalProducts = () => {
    return cart.reduce((total, item) => {
      const price = parseFloat(item.price);
      const quantity = parseInt(item.quantity, 10);
      if (isNaN(price) || isNaN(quantity)) return total;
      return total + price * quantity;
    }, 0);
  };

  useEffect(() => {
    setSelectedItems((prevSelectedItems) =>
      prevSelectedItems.filter((index) => index < cart.length),
    );
  }, [cart]);

  useEffect(() => {
    if (selectedItems.length === cart.length) {
      setSelectAll(true);
    } else {
      setSelectAll(false);
    }
  }, [selectedItems, cart.length]);

  const handleProceedToPayment = () => {
    if (selectedItems.length > 0) {
      navigate("/payment", {
        state: {
          cart: selectedItems.map((index) => cart[index]),
          total: calculateTotal(),
          totalProducts: calculateTotalProducts(),
        },
      });
    }
  };

  return (
    <Box className="cart-page-container">
      <Typography className="cart-page-title" component="h1">
        Giỏ Hàng
      </Typography>
      {cart.length === 0 ? (
        <Typography variant="h6" align="center" className="cart-page-empty">
          Giỏ hàng của bạn đang trống.
        </Typography>
      ) : (
        <div className="cart-page-table-wrap">
          <table className="cart-page-table">
          <thead>
            <tr>
              <th>
                <input
                  className="cart-page-checkbox"
                  type="checkbox"
                  checked={selectAll}
                  onChange={handleSelectAll}
                />
              </th>
              <th>Hình</th>
              <th>Tên</th>
              <th>Số lượng</th>
              <th>Giá</th>
              <th>Tổng tiền sản phẩm</th>
              <th>Xóa</th>
            </tr>
          </thead>
          <tbody>
            {cart.map((item, index) => (
              <tr key={index}>
                <td>
                  <input
                    className="cart-page-checkbox"
                    type="checkbox"
                    checked={selectedItems.includes(index)}
                    onChange={() => handleSelectItem(index)}
                  />
                </td>
                <td>
                  <img
                    src={item.imageUrl}
                    alt={item.name}
                    className="cart-page-product-image"
                  />
                </td>
                <td>
                  <Typography variant="body1" className="cart-page-product-name">
                    {item.name}
                  </Typography>
                </td>
                <td>
                  <Box className="cart-page-quantity-controls">
                    <Button
                      className="cart-page-quantity-btn"
                      onClick={() => handleQuantityChange(index, -1)}
                    >
                      -
                    </Button>
                    <Typography className="cart-page-quantity-value">
                      {item.quantity}
                    </Typography>
                    <Button
                      className="cart-page-quantity-btn"
                      onClick={() => handleQuantityChange(index, 1)}
                    >
                      +
                    </Button>
                  </Box>
                </td>
                <td>
                  <Typography variant="body1" className="cart-page-price">
                    {item.price.toLocaleString("vi-VN")} VNĐ
                  </Typography>
                </td>
                <td>
                  <Typography variant="body1" className="cart-page-price">
                    {(item.price * item.quantity).toLocaleString("vi-VN")} VNĐ
                  </Typography>
                </td>
                <td>
                  <IconButton
                    onClick={() => handleDeleteItem(index)}
                    color="error"
                    className="cart-page-delete-button"
                  >
                    <DeleteIcon />
                  </IconButton>
                </td>
              </tr>
            ))}
            <tr className="cart-page-total-row">
              <td colSpan="5" className="cart-page-text-right">
                Tổng tiền tất cả sản phẩm trong giỏ hàng:
              </td>
              <td className="cart-page-price cart-page-total-products">
                {calculateTotalProducts().toLocaleString("vi-VN")} VNĐ
              </td>
              <td></td>
            </tr>
          </tbody>
          </table>
        </div>
      )}
      <Typography variant="h6" className="cart-page-selected-total">
        Tổng Tiền Cần Thanh Toán Cho Các Sản Phẩm Đã Lựa Chọn:{" "}
        {calculateTotal().toLocaleString("vi-VN")} VNĐ
      </Typography>
      <Box className="cart-page-actions">
        <Button
          className="cart-page-checkout-btn"
          onClick={handleProceedToPayment}
          disabled={selectedItems.length === 0}
        >
          Tiến Hành Thanh Toán
        </Button>
        <Button
          className="cart-page-continue-btn"
          onClick={() => navigate("/products")}
        >
          Mua tiếp
        </Button>
      </Box>
    </Box>
  );
};

export default CartPage;
