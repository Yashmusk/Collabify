import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import "./Home.css";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      className="header-container"
      animate={{
        height: isScrolled ? 60 : 90,
        backgroundColor: isScrolled ? "#fff" : "rgba(255,255,255,0.4)",
        boxShadow: isScrolled
          ? "0 2px 8px rgba(0,0,0,0.1)"
          : "0 0 0 rgba(0,0,0,0)",
        backdropFilter: isScrolled ? "blur(10px)" : "blur(0px)",
      }}
      transition={{ duration: 0.3 }}
    >
      <div className="header-left">
        <img
          src="https://pbs.twimg.com/profile_images/1084034995281412101/4_NhLNIe_400x400.jpg"
          alt="logo"
          className="header-logo"
        />
        <h2 className="header-title">Collabify</h2>
      </div>

      <nav className="header-nav">
        <a href="#">Home</a>
        <a href="#">Features</a>
        <a href="#">Pricing</a>
        <a href="#">About</a>
      </nav>

      <div className="header-right">
        <button className="login-btn">Login</button>
      </div>
    </motion.header>
  );
};

export default Header;
