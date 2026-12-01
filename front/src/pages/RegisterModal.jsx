import { useState } from "react";
import styles from "./css/RegisterModal.module.css";
import { Stack, TextField, Button } from "@mui/material";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/material.css";

export default function RegisterModal({ open, onClose, subscriptionType }) {
  const [full_name, setFullName] = useState("");
  const [birth_date, setBirthDate] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [body_mass_index, setBMI] = useState("");
  const [password, setPassword] = useState("");

  const [cardNumber, setCardNumber] = useState("");
  const [cardHolder, setCardHolder] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");

  if (!open) return null;

  const submitForm = async () => {
    if (!subscriptionType) {
      alert("Ошибка: абонемент не выбран!");
      return;
    }

    if (!cardNumber || !cardHolder || !cardExpiry || !cardCvv) {
      alert("Введите корректные данные карты!");
      return;
    }

    const res = await fetch("http://127.0.0.1:8000/admin/clients", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        full_name,
        birth_date,
        phone,
        email,
        body_mass_index,
        password,
        subscription_type_id: subscriptionType,
      }),
    });

    const data = await res.json();
    if (!res.ok) {
      alert("Ошибка: " + data.detail);
      return;
    }

    alert("Покупка прошла успешно! Теперь войдите в аккаунт.");
    onClose();
  };

  return (
    <div className={styles.modalOverlay}>
      <div className={styles.modalContent}>
        <button className={styles.modalBtnClose} onClick={onClose}>
          &times;
        </button>

        <h2 className={styles.modalTitle}>Оформление абонемента</h2>

        <Stack direction="column" spacing={2}>
          <TextField
            required
            label="ФИО"
            variant="outlined"
            value={full_name}
            onChange={(e) => setFullName(e.target.value)}
          />

          <TextField
            required
            label="Дата Рождения"
            type="date"
            variant="outlined"
            slotProps={{ inputLabel: { shrink: true } }}
            value={birth_date}
            onChange={(e) => setBirthDate(e.target.value)}
          />

          <TextField
            required
            type="password"
            label="Пароль"
            variant="outlined"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <PhoneInput country={"ru"} value={phone} onChange={setPhone} nputStyle={{
            width: "300px",
            height: "56px", 
            fontSize: "16px",
            padding: "0 14px",
            borderRadius: "4px",
            border: "1px solid rgba(0, 0, 0, 0.23)",
            outline: "none",
          }} />


          <TextField
            required
            label="Email"
            variant="outlined"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <TextField
            required
            label="Индекс массы тела"
            variant="outlined"
            helperText="(Вес / (Рост*Рост))"
            value={body_mass_index}
            onChange={(e) => setBMI(e.target.value)}
          />

          {/* Данные карты */}
          <TextField
            required
            label="Номер карты"
            value={cardNumber}
            onChange={(e) => setCardNumber(e.target.value)}
          />

          <TextField
            required
            label="Имя на карте"
            value={cardHolder}
            onChange={(e) => setCardHolder(e.target.value)}
          />

          <Stack spacing={2} direction="row">
            <TextField
              required
              label="Срок (MM/YY)"
              value={cardExpiry}
              onChange={(e) => setCardExpiry(e.target.value)}
            />

            <TextField
              required
              label="CVV"
              type="password"
              value={cardCvv}
              onChange={(e) => setCardCvv(e.target.value)}
            />
          </Stack>
        </Stack>

        <Button
          sx={{ backgroundColor: "#f4b000", fontSize: "14px", mt: 2 }}
          variant="contained"
          onClick={submitForm}
        >
          Купить абонемент
        </Button>
      </div>
    </div>
  );
}
