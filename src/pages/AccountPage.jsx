import React, { useState } from "react";
import "./AccountPage.css";

const accountSections = [
  { id: "profile", label: "Thông tin cá nhân" },
  { id: "orders", label: "Đơn hàng của tôi" },
  { id: "address", label: "Sổ địa chỉ" },
  { id: "security", label: "Bảo mật tài khoản" },
];

const recentOrders = [
  {
    id: "TSH-240901",
    date: "25/04/2026",
    status: "Đang giao",
    total: "4.950.000 VNĐ",
  },
  {
    id: "TSH-240876",
    date: "20/04/2026",
    status: "Hoàn tất",
    total: "3.200.000 VNĐ",
  },
  {
    id: "TSH-240855",
    date: "12/04/2026",
    status: "Chờ xác nhận",
    total: "2.450.000 VNĐ",
  },
];

function AccountPage() {
  const [activeSection, setActiveSection] = useState("profile");

  return (
    <main className="account-page">
      <section className="account-hero">
        <p className="account-breadcrumb">Trang chủ / Tài khoản</p>
        <h1>Tài khoản của bạn</h1>
        <p>
          Theo dõi đơn hàng, cập nhật thông tin cá nhân và quản lý quyền lợi
          thành viên tại The Suits House.
        </p>
      </section>

      <section className="account-layout">
        <aside className="account-sidebar">
          <div className="account-user-card">
            <div className="account-avatar">NT</div>
            <div>
              <h3>Nguyen Thanh</h3>
              <p>Member Gold</p>
            </div>
          </div>

          <nav className="account-menu" aria-label="Danh mục tài khoản">
            {accountSections.map((section) => (
              <button
                key={section.id}
                type="button"
                className={`account-menu-item ${
                  activeSection === section.id ? "active" : ""
                }`}
                onClick={() => setActiveSection(section.id)}
              >
                {section.label}
              </button>
            ))}
          </nav>

          <button type="button" className="account-logout-btn">
            Đăng xuất
          </button>
        </aside>

        <div className="account-content">
          <div className="account-stats-grid">
            <article className="account-stat-card">
              <h4>Đơn hàng tháng này</h4>
              <strong>05</strong>
              <p>Tăng 20% so với tháng trước</p>
            </article>
            <article className="account-stat-card">
              <h4>Điểm thành viên</h4>
              <strong>1.280</strong>
              <p>Còn 220 điểm để lên hạng Platinum</p>
            </article>
            <article className="account-stat-card">
              <h4>Ưu đãi khả dụng</h4>
              <strong>03</strong>
              <p>Hạn sử dụng gần nhất: 10/05/2026</p>
            </article>
          </div>

          <section className="account-panel">
            {activeSection === "profile" && (
              <>
                <header className="account-panel-header">
                  <h2>Thông tin cá nhân</h2>
                  <button type="button">Lưu thay đổi</button>
                </header>

                <div className="account-form-grid">
                  <label>
                    Họ và tên
                    <input type="text" defaultValue="Nguyen Thanh" style={{ color: "white", backgroundColor: "transparent" }} />
                  </label>
                  <label>
                    Số điện thoại
                    <input type="tel" defaultValue="0909 111 222" style={{ color: "white", backgroundColor: "transparent" }} />
                  </label>
                  <label>
                    Email
                    <input
                      type="email"
                      defaultValue="nguyenthanh@example.com"
                      style={{ color: "white", backgroundColor: "transparent" }}
                    />
                  </label>
                  <label>
                    Ngày sinh
                    <input type="date" defaultValue="1997-06-12" style={{ color: "white", backgroundColor: "transparent" }} />
                  </label>
                </div>
              </>
            )}

            {activeSection === "orders" && (
              <>
                <header className="account-panel-header">
                  <h2>Đơn hàng gần đây</h2>
                  <button type="button">Xem tất cả</button>
                </header>

                <div className="account-orders-table-wrapper">
                  <table className="account-orders-table">
                    <thead>
                      <tr>
                        <th>Mã đơn</th>
                        <th>Ngày đặt</th>
                        <th>Trạng thái</th>
                        <th>Tổng tiền</th>
                      </tr>
                    </thead>
                    <tbody>
                      {recentOrders.map((order) => (
                        <tr key={order.id}>
                          <td>{order.id}</td>
                          <td>{order.date}</td>
                          <td>{order.status}</td>
                          <td>{order.total}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </>
            )}

            {activeSection === "address" && (
              <>
                <header className="account-panel-header">
                  <h2>Sổ địa chỉ</h2>
                  <button type="button">Thêm địa chỉ mới</button>
                </header>

                <div className="account-address-card">
                  <h4>Địa chỉ mặc định</h4>
                  <p>Nguyen Thanh - 0909 111 222</p>
                  <p>12 Nguyễn Văn Cừ, Phường 2, Quận 5, TP.HCM</p>
                </div>
              </>
            )}

            {activeSection === "security" && (
              <>
                <header className="account-panel-header">
                  <h2>Bảo mật tài khoản</h2>
                  <button type="button">Cập nhật mật khẩu</button>
                </header>

                <div className="account-security-list">
                  <div>
                    <h4>Mật khẩu</h4>
                    <p>Đã cập nhật lần cuối: 15/03/2026</p>
                  </div>
                  <div>
                    <h4>Xác thực 2 bước</h4>
                    <p>Chưa bật - Khuyến nghị kích hoạt để bảo mật tốt hơn</p>
                  </div>
                  <div>
                    <h4>Thiết bị đăng nhập gần nhất</h4>
                    <p>Windows - TP.HCM - 27/04/2026 21:42</p>
                  </div>
                </div>
              </>
            )}
          </section>
        </div>
      </section>
    </main>
  );
}

export default AccountPage;
