// import { useState } from "react";
// import { Link } from "react-router-dom";
// import { DownOutlined, MenuOutlined, CloseOutlined } from "@ant-design/icons";
// import { Dropdown, Space } from "antd";
// import styles from "./MobileNavbar.module.css"; // Make sure this file exists

// const MobileNavbar = ({items, otherItems, placement}) => {
//   const [menuOpen, setMenuOpen] = useState(false);

//   return (
//     <>
//       {/* Hamburger Button */}
//       <div className={styles.hamburger} onClick={() => setMenuOpen(true)}>
//         <MenuOutlined />
//       </div>

//       {/* Overlay & Slide Menu */}
//       <div className={`${styles.overlay} ${menuOpen ? styles.show : ""}`}>
//         <div className={styles.sideMenu}>
//           <div className={styles.closeIcon} onClick={() => setMenuOpen(false)}>
//             <CloseOutlined />
//           </div>

//           <ul className={styles.listContainer}>
//             <li className={styles.listItems}>
//               <Link to="./">Home</Link>
//             </li>
//             <li className={styles.listItems}>
//               <Link to="./aboutus">About Us</Link>
//             </li>
//             <li className={styles.listItems}>
//               <Dropdown menu={{ items }} >
//                 <a href="#" onClick={(e) => e.preventDefault()}>
//                   <Space>
//                     Shop
//                     <DownOutlined />
//                   </Space>
//                 </a>
//               </Dropdown>
//             </li>
//             <li className={styles.listItems}>
//               <Link to="/contactus">
//                 Contact Us
//               </Link>
//             </li>
//             <li className={styles.listItems}>
//               <Dropdown menu={{ items: otherItems }} placement={placement}>
//                 <a href="#" onClick={(e) => e.preventDefault()}>
//                   <Space>
//                     Coming Soon
//                     <DownOutlined />
//                   </Space>
//                 </a>
//               </Dropdown>
//             </li>
//             <li className={styles.listItems}>
//               <Link to="/howitworks">How It Works</Link>
//             </li>
//             <li className={styles.listItems}>
//               <Link to="/myaccount" state={{ myOrder: "orders" }} placement={placement}>
//                 My Orders
//               </Link>
//             </li>
//           </ul>
//         </div>
//       </div>
//     </>
//   );
// };

// export default MobileNavbar;

import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { DownOutlined, MenuOutlined, CloseOutlined } from "@ant-design/icons";
import { Dropdown, Space } from "antd";
import styles from "./MobileNavbar.module.css";

const MobileNavbar = ({ items, otherItems, placement }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const sidebarRef = useRef(null);

  // Close sidebar when clicking outside
useEffect(() => {
  const handleOutsideClick = (event) => {
    const sidebarClicked = sidebarRef.current?.contains(event.target);
    const dropdownClicked = event.target.closest(".ant-dropdown");
    const dropdownTrigger = event.target.closest(".ant-dropdown-trigger");

    if (menuOpen && !sidebarClicked && !dropdownClicked && !dropdownTrigger) {
      setMenuOpen(false);
    }
  };

  document.addEventListener("mousedown", handleOutsideClick);
  return () => {
    document.removeEventListener("mousedown", handleOutsideClick);
  };
}, [menuOpen]);


  return (
    <>
      <div className={styles.hamburger} onClick={() => setMenuOpen(true)}>
        <MenuOutlined />
      </div>

      <div className={`${styles.overlay} ${menuOpen ? styles.show : ""}`}>
        <div className={styles.sideMenu} ref={sidebarRef}>
          <div className={styles.closeIcon} onClick={() => setMenuOpen(false)}>
            <CloseOutlined />
          </div>

          <ul className={styles.listContainer}>
            <li className={styles.listItems}>
              <Link to="./">Home</Link>
            </li>
            <li className={styles.listItems}>
              <Link to="./aboutus">About Us</Link>
            </li>
            <li className={styles.listItems}>
              <Dropdown menu={{ items }}>
                <a href="#" onClick={(e) => e.preventDefault()}>
                  <Space>
                    Shop
                    <DownOutlined />
                  </Space>
                </a>
              </Dropdown>
            </li>
            <li className={styles.listItems}>
              <Link to="/contactus">Contact Us</Link>
            </li>
            <li className={styles.listItems}>
              <Dropdown menu={{ items: otherItems }} placement={placement}>
                <a href="#" onClick={(e) => e.preventDefault()}>
                  <Space>
                    Coming Soon
                    <DownOutlined />
                  </Space>
                </a>
              </Dropdown>
            </li>
            <li className={styles.listItems}>
              <Link to="/howitworks">How It Works</Link>
            </li>
            <li className={styles.listItems}>
              <Link to="/myaccount" state={{ myOrder: "orders" }}>
                My Orders
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </>
  );
};

export default MobileNavbar;
