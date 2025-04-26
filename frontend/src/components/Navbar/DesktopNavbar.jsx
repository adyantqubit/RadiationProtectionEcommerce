import React from "react";
import styles from "./DesktopNavbar.module.css";
import { Link } from "react-router-dom";
import { Dropdown, Space } from "antd";
import { DownOutlined } from "@ant-design/icons";

const DesktopNavbar = ({ items, otherItems, placement }) => {
  return (
    <>
      <div className={styles.headerBottom}>
        <div className={styles.navContainer}>
          <ul className={styles.listContainer}>
            <li className={styles.listItems}>
              {/* <a href="#">About</a> */}
              <Link to="./">Home</Link>
            </li>
            <li className={styles.listItems}>
              {/* <a href="#">About</a> */}
              <Link to="./aboutus">About Us</Link>
            </li>
            <li className={styles.listItems}>
              <Dropdown menu={{ items }} placement={placement}>
                <a href="#" onClick={(e) => e.preventDefault()}>
                  <Space>
                    Shop
                    <DownOutlined />
                  </Space>
                </a>
              </Dropdown>
            </li>
            <li className={styles.listItems}>
              <Link to="/contactus" className={`${styles.contactUsContainer}`}>
                Contact Us
              </Link>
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

export default DesktopNavbar;
