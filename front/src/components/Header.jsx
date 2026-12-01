import "../pages/css/HomePage.css";
import { Link } from "react-router-dom";
import { ButtonGroup, Button } from "@mui/material";
import { useState, useEffect } from "react";
import LoginModal from "../pages/LoginModal";

export default function Header() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [showRegister, setShowRegister] = useState(false);

  useEffect(() => {
    const loggedIn = localStorage.getItem("isLoggedIn") === "true";
    setIsLoggedIn(loggedIn);
  }, []);

  const handleLoginSuccess = () => {
    setIsLoggedIn(true);
    localStorage.setItem("isLoggedIn", "true");
    setShowLogin(false);
    setShowRegister(false);
  };

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("token");

    setIsLoggedIn(false);

    alert("Вы вышли из аккаунта");
  };

  const switchToLogin = () => {
    setShowRegister(false);
    setShowLogin(true);
  };

  const switchToRegister = () => {
    setShowLogin(false);
    setShowRegister(true);
  };

  return (
    <header className="header">
      <div className="logo">
        <span className="logo-black">Fit</span>
        <span className="logo-yellow">Core</span>
      </div>

      <nav className="menu-tabs">
        <ButtonGroup variant="contained" size="large">
          <Button sx={{ backgroundColor: "#f4b000" }} component={Link} to="/">Главное</Button>
          <Button sx={{ backgroundColor: "#f4b000" }} component={Link} to="/staff">Персонал</Button>
          <Button sx={{ backgroundColor: "#f4b000" }} component={Link} to="/halls">Залы</Button>
          <Button sx={{ backgroundColor: "#f4b000" }} component={Link} to="/subscriptions">Абонементы</Button>

          {isLoggedIn ? (
            <>
            <Button sx={{ backgroundColor: "#f4b000" }} component={Link} to="/dashboard">
              Личный кабинет
              </Button>
              <Button
                sx={{ backgroundColor: "#d9534f", marginLeft: "10px" }}
                onClick={handleLogout}
                >
               Выйти
                </Button>
              </>
              ) : (
                <Button sx={{ backgroundColor: "#f4b000" }} onClick={() => setShowLogin(true)}>
                Войти
              </Button>
              )}
        </ButtonGroup>
      </nav>

      <LoginModal
        open={showLogin}
        onClose={() => setShowLogin(false)}
        onLoginSuccess={handleLoginSuccess}
        switchToRegister={switchToRegister}
      />
    </header>
  );
}
