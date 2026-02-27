import React from "react";
import { NavLink } from "react-router-dom";

/**
 * Component Footer hiển thị phần chân trang với các liên kết và thông tin bản quyền.
 *
 * @returns JSX.Element Phần chân trang của ứng dụng.
 */
const Footer: React.FC = () => {
  return (
    <footer className="w-full bg-gray-700 text-white text-center py-5 z-[1000] border-0">
      <div className="footer-links">
        <ul className="list-none m-0 p-0 flex justify-center mb-5">
          <li>
            <NavLink
              to="/about"
              className={({ isActive }) =>
                `no-underline text-white mx-3.5 font-bold ${
                  isActive ? "underline" : "hover:text-gray-200"
                }`
              }
            >
              Giới thiệu
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/contact"
              className={({ isActive }) =>
                `no-underline text-white mx-3.5 font-bold ${
                  isActive ? "underline" : "hover:text-gray-200"
                }`
              }
            >
              Liên hệ
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/terms"
              className={({ isActive }) =>
                `no-underline text-white mx-3.5 font-bold ${
                  isActive ? "underline" : "hover:text-gray-200"
                }`
              }
            >
              Điều khoản & Điều kiện
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/privacy"
              className={({ isActive }) =>
                `no-underline text-white mx-3.5 font-bold ${
                  isActive ? "underline" : "hover:text-gray-200"
                }`
              }
            >
              Chính sách bảo mật
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/faqs"
              className={({ isActive }) =>
                `no-underline text-white mx-3.5 font-bold ${
                  isActive ? "underline" : "hover:text-gray-200"
                }`
              }
            >
              Câu hỏi thường gặp
            </NavLink>
          </li>
        </ul>
      </div>
      <div className="footer-info">
        <p className="text-white m-0">
          &copy; 2025 Huy Mart. Mọi quyền được bảo lưu.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
