import React, { useState } from "react";

const LoginForm = () => {
  const [activeTab, setActiveTab] = useState("login"); // State để chuyển đổi giữa login và signup
  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });
  const [signupData, setSignupData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [loginError, setLoginError] = useState("");
  const [signupError, setSignupError] = useState("");
  const [loginSuccess, setLoginSuccess] = useState("");

  // Xử lý thay đổi input login
  const handleLoginChange = (e) => {
    const { name, value } = e.target;
    setLoginData({ ...loginData, [name]: value });
  };

  // Xử lý thay đổi input signup
  const handleSignupChange = (e) => {
    const { name, value } = e.target;
    setSignupData({ ...signupData, [name]: value });
  };

  // Xử lý submit form login
  const handleLoginSubmit = (e) => {
    e.preventDefault();
    setLoginError("");
    setLoginSuccess("");

    // Validation
    if (!loginData.email || !loginData.password) {
      setLoginError("Vui lòng nhập email và mật khẩu!");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(loginData.email)) {
      setLoginError("Email không hợp lệ!");
      return;
    }

    if (loginData.password.length < 6) {
      setLoginError("Mật khẩu phải có ít nhất 6 ký tự!");
      return;
    }

    setLoginSuccess("Đăng nhập thành công! Chào mừng bạn trở lại.");
    setLoginData({ email: "", password: "" });
    
    // TODO: Gọi API đăng nhập
  };

  // Xử lý submit form signup
  const handleSignupSubmit = (e) => {
    e.preventDefault();
    setSignupError("");

    // Validation
    if (
      !signupData.fullName ||
      !signupData.email ||
      !signupData.password ||
      !signupData.confirmPassword
    ) {
      setSignupError("Vui lòng điền đầy đủ thông tin!");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(signupData.email)) {
      setSignupError("Email không hợp lệ!");
      return;
    }

    if (signupData.password.length < 6) {
      setSignupError("Mật khẩu phải có ít nhất 6 ký tự!");
      return;
    }

    if (signupData.password !== signupData.confirmPassword) {
      setSignupError("Mật khẩu xác nhận không khớp!");
      return;
    }

    setLoginSuccess("Đăng ký thành công! Vui lòng đăng nhập.");
    setSignupData({
      fullName: "",
      email: "",
      password: "",
      confirmPassword: "",
    });
    setTimeout(() => setActiveTab("login"), 2000);
    
    // TODO: Gọi API đăng ký
  };

  return (
    <div className="login-container">
      <div className="login-wrapper">
        {/* Logo/Header */}
        <div className="login-header">
          <h1>THE SUITS HOUSE</h1>
          <p>Chào mừng bạn</p>
        </div>

        {/* Tab Navigation */}
        <div className="login-tabs">
          <button
            className={`tab-btn ${activeTab === "login" ? "active" : ""}`}
            onClick={() => {
              setActiveTab("login");
              setLoginError("");
              setSignupError("");
            }}
          >
            Đăng Nhập
          </button>
          <button
            className={`tab-btn ${activeTab === "signup" ? "active" : ""}`}
            onClick={() => {
              setActiveTab("signup");
              setLoginError("");
              setSignupError("");
            }}
          >
            Đăng Ký
          </button>
        </div>

        {/* Login Form */}
        {activeTab === "login" && (
          <form className="login-form" onSubmit={handleLoginSubmit}>
            <div className="form-group">
              <label htmlFor="login-email">Email</label>
              <input
                type="email"
                id="login-email"
                name="email"
                placeholder="Nhập email của bạn"
                value={loginData.email}
                onChange={handleLoginChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="login-password">Mật Khẩu</label>
              <input
                type="password"
                id="login-password"
                name="password"
                placeholder="Nhập mật khẩu"
                value={loginData.password}
                onChange={handleLoginChange}
              />
            </div>

            {loginError && <div className="error-message">{loginError}</div>}
            {loginSuccess && (
              <div className="success-message">{loginSuccess}</div>
            )}

            <div className="form-options">
              <label>
                <input type="checkbox" /> Nhớ mật khẩu
              </label>
              <a href="#forgot">Quên mật khẩu?</a>
            </div>

            <button type="submit" className="btn-submit">
              Đăng Nhập
            </button>

            <div className="social-login">
              <p>Hoặc đăng nhập bằng</p>
              <div className="social-buttons">
                <button type="button" className="btn-facebook">
                  Facebook
                </button>
                <button type="button" className="btn-google">
                  Google
                </button>
              </div>
            </div>
          </form>
        )}

        {/* Signup Form */}
        {activeTab === "signup" && (
          <form className="login-form" onSubmit={handleSignupSubmit}>
            <div className="form-group">
              <label htmlFor="signup-name">Họ Tên</label>
              <input
                type="text"
                id="signup-name"
                name="fullName"
                placeholder="Nhập họ tên đầy đủ"
                value={signupData.fullName}
                onChange={handleSignupChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="signup-email">Email</label>
              <input
                type="email"
                id="signup-email"
                name="email"
                placeholder="Nhập email"
                value={signupData.email}
                onChange={handleSignupChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="signup-password">Mật Khẩu</label>
              <input
                type="password"
                id="signup-password"
                name="password"
                placeholder="Tạo mật khẩu (tối thiểu 6 ký tự)"
                value={signupData.password}
                onChange={handleSignupChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="signup-confirm">Xác Nhận Mật Khẩu</label>
              <input
                type="password"
                id="signup-confirm"
                name="confirmPassword"
                placeholder="Xác nhận mật khẩu"
                value={signupData.confirmPassword}
                onChange={handleSignupChange}
              />
            </div>

            {signupError && <div className="error-message">{signupError}</div>}
            {loginSuccess && (
              <div className="success-message">{loginSuccess}</div>
            )}

            <div className="form-agreement">
              <label>
                <input type="checkbox" required />
                Tôi đồng ý với{" "}
                <a href="#terms">Điều khoản dịch vụ</a> và{" "}
                <a href="#privacy">Chính sách bảo mật</a>
              </label>
            </div>

            <button type="submit" className="btn-submit">
              Đăng Ký
            </button>
          </form>
        )}
      </div>

      {/* Background Decoration */}
      <div className="login-background"></div>
    </div>
  );
};

export default LoginForm;
