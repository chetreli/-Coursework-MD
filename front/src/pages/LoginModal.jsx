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
  if (!email.trim() || !password) {
    alert("Заполните email и пароль");
    return;
  }

  try {
    // Сначала пробуем авторизацию сотрудника
    let res = await fetch("http://127.0.0.1:8000/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: email.trim(), password }),
    });

    let data = await res.json();

    // Если сотрудник не найден, пробуем клиента
    if (!res.ok && res.status === 401) {
      res = await fetch("http://127.0.0.1:8000/clients/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), password }),
      });

      data = await res.json();
    }

    if (!res.ok) {
      alert("Ошибка: " + data.detail);
      return;
    }

    const isClient = data.role === "client";

    if (isClient) {
      if (!data.client_id) {
        alert("Не получен ID клиента");
        return;
      }

      localStorage.setItem("client_id", data.client_id);

      const subCheck = await fetch(
        `http://127.0.0.1:8000/clients/check-subscription/${data.client_id}`
      );

      const subData = await subCheck.json();

      if (!subData || !subData.active) {
        localStorage.removeItem("token");
        localStorage.removeItem("role");
        localStorage.removeItem("user_id");
        localStorage.removeItem("client_id");

        alert("Для продолжения купите абонемент!");
        navigate("/subscriptions");
        return;
      }
    }

    localStorage.setItem("token", data.access_token);
    localStorage.setItem("role", data.role);
    localStorage.setItem("full_name", data.full_name);

    localStorage.setItem(
      "user_id",
      isClient ? data.client_id : data.staff_id
    );

    if (onLoginSuccess) onLoginSuccess(data);

    onClose();

    if (data.role === "admin") {
      navigate("/admin/dashboard");
    } else if (data.role === "trainer") {
      navigate("/trainer/dashboard");
    } else {
      navigate("/dashboard");
    }

  } catch (error) {
    console.error("Ошибка авторизации:", error);
    alert("Не удалось подключиться к серверу");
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
