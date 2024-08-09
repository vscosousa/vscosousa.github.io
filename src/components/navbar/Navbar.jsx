import React, { useState } from "react";
import styles from "./Navbar.module.css";
import logo from "../../../assets/navbar/logo.png";

export const Navbar = () => {
  return (
    <nav className={styles.navbar}>
      <a href="/">
        <img src={logo} alt="logo" className={styles.logo}/>
      </a>
    </nav>
  );
};