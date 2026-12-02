
import { Link, useNavigate } from "react-router-dom";
import { ButtonGroup, Button } from "@mui/material";
import "../pages/css/HomePage.css";

export default function HeaderAdmin() {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Удаляем данные авторизации
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("user_id");
    localStorage.removeItem("client_id");
    localStorage.removeItem("full_name");

    alert("Вы вышли из аккаунта администратора");

    // Возвращаемся на главную
    navigate("/");
  };

  return (
    <header className="header">
      <div className="logo">
        <span className="logo-black">Fit</span>
        <span className="logo-yellow">Core</span>

        <span
          style={{
            marginLeft: "10px",
            color: "#f4b000",
            fontWeight: "bold"
          }}
        >
          Admin
        </span>
      </div>

      <nav className="menu-tabs">
        <ButtonGroup variant="contained" size="large">

          <Button
            sx={{ backgroundColor: "#f4b000" }}
            component={Link}
            to="/admin/dashboard"
          >
            Главная
          </Button>

          <Button
            sx={{ backgroundColor: "#f4b000" }}
            component={Link}
            to="/admin/finance"
          >
            Финансы
          </Button>

          <Button
            sx={{ backgroundColor: "#f4b000" }}
            component={Link}
            to="/admin/trainigs"
          >
            Занятия
          </Button>

          <Button
            sx={{ backgroundColor: "#f4b000" }}
            component={Link}
            to="/admin/staff"
          >
            Персонал
          </Button>

          <Button
            sx={{ backgroundColor: "#f4b000" }}
            component={Link}
            to="/admin/clients"
          >
            Клиенты
          </Button>

          <Button
            sx={{ backgroundColor: "#f4b000" }}
            component={Link}
            to="/admin/halls"
          >
            Залы
          </Button>

          <Button
            sx={{ backgroundColor: "#f4b000" }}
            component={Link}
            to="/admin/inventory"
          >
            Оборудование
          </Button>

          <Button
            sx={{ backgroundColor: "#d9534f" }}
            onClick={handleLogout}
          >
            Выйти
          </Button>

        </ButtonGroup>
      </nav>
    </header>
  );
}
