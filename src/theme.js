/**
 * Theme Configuration
 * Nơi tập trung quản lý các biến giao diện (màu sắc, font, spacing, v.v.)
 * Phù hợp khi integrate với MUI, Chakra UI, hay styled-components
 */

export const theme = {
  // ============ COLORS ============
  colors: {
    // Primary Colors - Color scheme chính của thương hiệu
    primary: {
      main: "#ba8f44",        // Gold - Màu chính
      light: "#d4a574",       // Gold nhạt
      dark: "#8c6630",        // Nâu đậm
      darker: "#6b4d23",      // Nâu rất đậm
      contrastText: "#fff",   // Chữ trên nền primary
    },

    // Secondary Colors - Màu phụ trợ
    secondary: {
      main: "#333333",        // Dark gray - Màu chữ chính
      light: "#666666",       // Gray trung bình
      lighter: "#999999",     // Gray nhạt
      lightest: "#ddd",       // Border gray
      contrastText: "#fff",
    },

    // Neutral Colors - Màu trung lập
    neutral: {
      white: "#ffffff",
      black: "#000000",
      gray50: "#f9f9f9",      // Background nhạt
      gray100: "#f4f4f4",     // Alternate background
      gray200: "#e8e8e8",     // Subtle background
      gray300: "#ddd",        // Border
      gray400: "#999",        // Secondary text
      gray500: "#666",        // Secondary text
      gray600: "#333",        // Primary text
    },

    // Semantic Colors - Màu có ý nghĩa
    semantic: {
      success: "#28a745",     // Xanh lá - Thành công
      warning: "#ffc107",     // Vàng - Cảnh báo
      error: "#dc3545",       // Đỏ - Lỗi
      info: "#17a2b8",        // Xanh dương - Thông tin
    },

    // Background Colors
    background: {
      default: "#fff",
      paper: "#f9f9f9",
      dark: "#333",
    },

    // Text Colors
    text: {
      primary: "#333",
      secondary: "#666",
      tertiary: "#999",
      disabled: "#ccc",
      inverse: "#fff",
    },

    // Border Colors
    border: {
      light: "#f0f0f0",
      main: "#ddd",
      dark: "#999",
    },

    // Shadow Colors
    shadow: "rgba(0, 0, 0, 0.1)",
    shadowDark: "rgba(0, 0, 0, 0.2)",
  },

  // ============ TYPOGRAPHY ============
  typography: {
    // Font families
    fontFamily: {
      primary: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      secondary: "'Courier New', Courier, monospace",
      display: "'Georgia', serif",
    },

    // Font sizes
    fontSize: {
      xs: "12px",
      sm: "14px",
      base: "16px",
      lg: "18px",
      xl: "20px",
      "2xl": "24px",
      "3xl": "28px",
      "4xl": "32px",
      "5xl": "36px",
    },

    // Font weights
    fontWeight: {
      light: 300,
      normal: 400,
      medium: 500,
      semibold: 600,
      bold: 700,
      extrabold: 800,
    },

    // Line heights
    lineHeight: {
      tight: 1.2,
      normal: 1.5,
      relaxed: 1.75,
      loose: 2,
    },

    // Predefined text styles
    heading1: {
      fontSize: "32px",
      fontWeight: 700,
      lineHeight: 1.2,
      letterSpacing: "-1px",
    },

    heading2: {
      fontSize: "28px",
      fontWeight: 700,
      lineHeight: 1.3,
      letterSpacing: "-0.5px",
    },

    heading3: {
      fontSize: "24px",
      fontWeight: 600,
      lineHeight: 1.4,
    },

    heading4: {
      fontSize: "20px",
      fontWeight: 600,
      lineHeight: 1.4,
    },

    body1: {
      fontSize: "16px",
      fontWeight: 400,
      lineHeight: 1.5,
    },

    body2: {
      fontSize: "14px",
      fontWeight: 400,
      lineHeight: 1.5,
    },

    caption: {
      fontSize: "12px",
      fontWeight: 400,
      lineHeight: 1.4,
    },

    label: {
      fontSize: "14px",
      fontWeight: 500,
      lineHeight: 1.5,
      textTransform: "none",
    },
  },

  // ============ SPACING ============
  spacing: {
    0: "0",
    1: "4px",
    2: "8px",
    3: "12px",
    4: "16px",
    5: "20px",
    6: "24px",
    7: "28px",
    8: "32px",
    10: "40px",
    12: "48px",
    16: "64px",
    20: "80px",
    24: "96px",
    32: "128px",
  },

  // ============ BORDER RADIUS ============
  borderRadius: {
    none: "0",
    sm: "4px",
    base: "6px",
    md: "8px",
    lg: "12px",
    xl: "16px",
    full: "9999px",
  },

  // ============ SHADOWS ============
  shadows: {
    none: "none",
    sm: "0 1px 2px rgba(0, 0, 0, 0.05)",
    base: "0 2px 4px rgba(0, 0, 0, 0.1)",
    md: "0 4px 8px rgba(0, 0, 0, 0.1)",
    lg: "0 10px 20px rgba(0, 0, 0, 0.1)",
    xl: "0 10px 40px rgba(0, 0, 0, 0.15)",
    "2xl": "0 20px 50px rgba(0, 0, 0, 0.2)",
    "product-hover": "0 4px 8px rgba(186, 143, 68, 0.2)",
    "modal": "0 10px 50px rgba(0, 0, 0, 0.15)",
  },

  // ============ BREAKPOINTS (Responsive) ============
  breakpoints: {
    xs: "0px",
    sm: "480px",
    md: "768px",
    lg: "1024px",
    xl: "1280px",
    "2xl": "1536px",
  },

  // ============ TRANSITIONS ============
  transitions: {
    durations: {
      shortest: "150ms",
      shorter: "200ms",
      short: "250ms",
      standard: "300ms",
      complex: "375ms",
    },
    timingFunctions: {
      easeIn: "cubic-bezier(0.4, 0, 1, 1)",
      easeOut: "cubic-bezier(0, 0, 0.2, 1)",
      easeInOut: "cubic-bezier(0.4, 0, 0.2, 1)",
      linear: "linear",
    },
  },

  // ============ Z-INDEX ============
  zIndex: {
    hide: -1,
    auto: "auto",
    base: 0,
    dropdown: 100,
    sticky: 200,
    fixed: 300,
    backdrop: 400,
    offcanvas: 500,
    modal: 600,
    popover: 700,
    tooltip: 800,
  },

  // ============ BUTTON STYLES ============
  buttons: {
    primary: {
      backgroundColor: "#ba8f44",
      color: "#fff",
      padding: "12px 20px",
      borderRadius: "6px",
      fontSize: "15px",
      fontWeight: "bold",
      border: "none",
      cursor: "pointer",
      transition: "all 0.3s ease",
      "&:hover": {
        backgroundColor: "#8c6630",
        transform: "translateY(-2px)",
        boxShadow: "0 8px 20px rgba(186, 143, 68, 0.3)",
      },
      "&:active": {
        transform: "translateY(0)",
      },
    },

    secondary: {
      backgroundColor: "#fff",
      color: "#ba8f44",
      padding: "12px 20px",
      borderRadius: "6px",
      fontSize: "15px",
      fontWeight: "bold",
      border: "2px solid #ba8f44",
      cursor: "pointer",
      transition: "all 0.3s ease",
      "&:hover": {
        backgroundColor: "#ba8f44",
        color: "#fff",
      },
    },

    text: {
      backgroundColor: "transparent",
      color: "#ba8f44",
      padding: "12px 20px",
      border: "none",
      cursor: "pointer",
      fontSize: "15px",
      fontWeight: "bold",
      transition: "color 0.3s ease",
      "&:hover": {
        color: "#8c6630",
      },
    },
  },

  // ============ INPUT STYLES ============
  inputs: {
    base: {
      padding: "12px 15px",
      border: "1px solid #ddd",
      borderRadius: "6px",
      fontSize: "14px",
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      transition: "all 0.3s ease",
      "&:focus": {
        outline: "none",
        borderColor: "#ba8f44",
        boxShadow: "0 0 0 3px rgba(186, 143, 68, 0.1)",
      },
      "&::placeholder": {
        color: "#999",
      },
    },
  },

  // ============ CARD STYLES ============
  cards: {
    base: {
      backgroundColor: "#fff",
      border: "1px solid #ddd",
      borderRadius: "8px",
      boxShadow: "0 2px 8px rgba(0, 0, 0, 0.1)",
      padding: "20px",
      transition: "all 0.3s ease",
      "&:hover": {
        transform: "translateY(-5px)",
      },
    },
  },
};

// ============ Helper Functions ============

/**
 * Lấy giá trị từ theme
 * @example getThemeValue('colors.primary.main')
 */
export const getThemeValue = (path) => {
  return path.split(".").reduce((obj, key) => obj?.[key], theme);
};

/**
 * CSS Variables - Dùng cho CSS thuần
 * Sử dụng: var(--color-primary-main) trong CSS
 */
export const generateCSSVariables = () => {
  const cssVars = {};

  // Colors
  Object.entries(theme.colors).forEach(([colorGroup, colors]) => {
    if (typeof colors === "object") {
      Object.entries(colors).forEach(([colorKey, colorValue]) => {
        cssVars[`--color-${colorGroup}-${colorKey}`] = colorValue;
      });
    }
  });

  // Typography
  Object.entries(theme.typography.fontSize).forEach(([key, value]) => {
    cssVars[`--font-size-${key}`] = value;
  });

  // Spacing
  Object.entries(theme.spacing).forEach(([key, value]) => {
    cssVars[`--spacing-${key}`] = value;
  });

  // Border Radius
  Object.entries(theme.borderRadius).forEach(([key, value]) => {
    cssVars[`--radius-${key}`] = value;
  });

  // Shadows
  Object.entries(theme.shadows).forEach(([key, value]) => {
    cssVars[`--shadow-${key}`] = value;
  });

  return cssVars;
};

/**
 * Tạo CSS text cho :root
 */
export const getCSSVariablesString = () => {
  const vars = generateCSSVariables();
  return Object.entries(vars)
    .map(([key, value]) => `${key}: ${value};`)
    .join("\n");
};

export default theme;
