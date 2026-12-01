import "./css/HomePage.css";
import { useState } from "react";
import { Box, Button} from "@mui/material";
import { useNavigate } from "react-router-dom";
import LoginModal from "../pages/LoginModal";
import Header from "../components/Header";

export default function HomePage() {
  const [openReg, setOpenReg] = useState(false);
  const [openLogin, setOpenLogin] = useState(false);

  const navigate = useNavigate();

  const openRegister = () => {
    setOpenLogin(false);
    setOpenReg(true);
  };

  const openLoginWindow = () => {
    setOpenReg(false);
    setOpenLogin(true);
  };

  return (
    <div className="home-page">

      <Header />
      
      {openLogin && <LoginModal onClose={() => setOpenLogin(false)} onRegisterSwitch={openRegister} />}

      

      <div className="content">
        <main className="main">

          <p className="company-text">
            FitCore — это комплексная система автоматизации для эффективного управления спортклубами,
            охватывающая все ключевые процессы: работу с клиентами, персоналом, залами, занятиями,
            финансами и инвентарём.
          </p>

          <Box sx={{ display: "flex", justifyContent: "center", gap: 60 }}>
          <Button
            variant="contained"
            onClick={openRegister}
            sx={{
              backgroundColor: "#f4b000",
              "&:hover": { backgroundColor: "#e5a800" },
              fontWeight: "bold",
              fontSize: "18px",
              px: 4,
              py: 1.8,
              borderRadius: "12px",
            }}
          >
            Стать Клиентом Fit Core
          </Button>

          <Button
            variant="contained"
            onClick={() => navigate("/admin/finance")}
            sx={{
              backgroundColor: "black",
              "&:hover": { backgroundColor: "#333" },
              fontWeight: "bold",
              fontSize: "18px",
              px: 4,
              py: 1.8,
              borderRadius: "12px",
            }}>
            Администрация
          </Button>
        </Box>

        </main>
      </div>
    </div>
  );
}
