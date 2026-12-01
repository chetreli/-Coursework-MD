import { useNavigate } from "react-router-dom";
import { useState } from "react";
import styles from "./css/LoginModal.module.css";
import { Button } from "@mui/material";

export default function LoginModal({ open, onClose, onLoginSuccess, switchToRegister }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  if (!open) return null;

  const submitForm = async () => {
    // Определяем, какой эндпоинт использовать
    const isStaff = email.endsWith("@admin.com") || email.endsWith("@admin.ru") || email.endsWith("@staff.com") || email.endsWith("@staff.ru");
    const endpoint = isStaff ? "http://127.0.0.1:8000/auth/login" : "http://127.0.0.1:8000/clients/login";

    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();

    if (!res.ok) {
      alert("Ошибка: " + data.detail);
      return;
    }

    const isClient = data.role === "client";

    if (isClient) {
        if (!data.client_id) {
        alert("Ошибка: client_id не получен. Обратитесь к администратору.");
        return;
      }
      localStorage.setItem("client_id", data.client_id);
    }
    
    localStorage.setItem("token", data.access_token);
    localStorage.setItem("role", data.role);
    localStorage.setItem("full_name", data.full_name);
    localStorage.setItem("user_id", isClient ? data.client_id : data.staff_id);

    if (isClient) {
      const subCheck = await fetch(`http://127.0.0.1:8000/clients/check-subscription/${data.client_id}`);
      const subData = await subCheck.json();

      if (!subData || !subData.active) {
        alert("Для продолжения купите абонемент!");
        navigate("/subscriptions");
        return;
      }
    }

    if (onLoginSuccess) onLoginSuccess(data);

    onClose();
    if (data.role === "admin") {
      navigate("/admin/dashboard");
    } else if (data.role === "trainer") {
      navigate("/trainer/dashboard");
    } else {
      navigate("/dashboard");
    }
  };

  return (
    <div className={styles.modalOverlay}>
      <div className={styles.modalContent}>

        <button className={styles.modalBtnClose} onClick={onClose}>
          &times;
        </button>

        <h2 className={styles.modalTitle}>Войти</h2>

        <input
          className={styles.modalInput}
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          className={styles.modalInput}
          type="password"
          placeholder="Пароль"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <Button
          sx={{ backgroundColor: "#f4b000", fontSize: "13px" }}
          variant="contained"
          onClick={submitForm}
        >
          Войти
        </Button>

        <Button
          sx={{
            backgroundColor: "#8b8b8bff",
            color: "white",
            fontSize: "10px",
            width: "250px",
            alignSelf: "center"
          }}
          size="small"
          variant="contained"
          onClick={() => navigate("/subscriptions")}
        >
          Нет аккаунта? Зарегистрироваться
        </Button>
      </div>
    </div>
  );
}
