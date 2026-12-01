import { Link } from "react-router-dom";
import { ButtonGroup, Button } from "@mui/material";
import "../pages/css/HomePage.css";
import { useEffect, useState } from "react";

export default function HeaderAdmin() {
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);

  useEffect(() => {
    const adminLoggedIn = localStorage.getItem("isAdminLoggedIn") === "true";
    setIsAdminLoggedIn(adminLoggedIn);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("isAdminLoggedIn");
    localStorage.removeItem("token");
    setIsAdminLoggedIn(false);
    alert("Администратор вышел из аккаунта");
  };

  return (
    <header className="header">
      <div className="logo">
        <span className="logo-black">Fit</span>
        <span className="logo-yellow">Core</span>
        <span style={{ marginLeft: "10px", color: "#f4b000", fontWeight: "bold" }}>
          Admin
        </span>
      </div>

      <nav className="menu-tabs">
        <ButtonGroup variant="contained" size="large">
          <Button sx={{ backgroundColor: "#f4b000" }} component={Link} to="/admin/finance">
            Финансы
          </Button>
          <Button sx={{ backgroundColor: "#f4b000" }} component={Link} to="/admin/trainigs">
            Занятия
          </Button>
          <Button sx={{ backgroundColor: "#f4b000" }} component={Link} to="/admin/staff">
            Персонал
          </Button>
          <Button sx={{ backgroundColor: "#f4b000" }} component={Link} to="/admin/clients">
            Клиенты
          </Button>
          <Button sx={{ backgroundColor: "#f4b000" }} component={Link} to="/admin/halls">
            Залы
          </Button>
          <Button sx={{ backgroundColor: "#f4b000" }} component={Link} to="/admin/inventory">
            Оборудование
          </Button>

          {isAdminLoggedIn && (
            <Button
              sx={{ backgroundColor: "#d9534f", marginLeft: "10px" }}
              onClick={handleLogout}
            >
              Выйти
            </Button>
          )}
        </ButtonGroup>
      </nav>
    </header>
  );
}
