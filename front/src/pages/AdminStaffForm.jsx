import { useEffect, useState } from "react";
import {
  Box,
  TextField,
  Button,
  MenuItem,
  Typography,
} from "@mui/material";
import axios from "axios";

export default function AdminStaffForm({ staffId, onClose }) {
  const [formData, setFormData] = useState({
  full_name: "",
  phone: "",
  email: "",
  position: "",
  salary: "",
  password: "",
  });
  const [loading, setLoading] = useState(false);
  const [positions, setPositions] = useState([]);

  const isEditing = Boolean(staffId);

  // Получаем список должностей для select
  const fetchPositions = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get("http://localhost:8000/staff/positions", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setPositions(res.data);
    } catch (err) {
      console.error("Ошибка загрузки должностей:", err);
    }
  };

  // Если редактирование, загружаем данные сотрудника
  const fetchStaff = async () => {
    if (!isEditing) return;
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get(`http://localhost:8000/staff/${staffId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setFormData({
         full_name: res.data.full_name || "",
  phone: res.data.phone || "",
  email: res.data.email || "",
  position: res.data.position || "",
  password: "",
      });
    } catch (err) {
      console.error("Ошибка загрузки сотрудника:", err);
    }
  };

  useEffect(() => {
    fetchPositions();
    if (isEditing) fetchStaff();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const token = localStorage.getItem("token");

      if (isEditing) {
        await axios.put(
          `http://localhost:8000/staff/${staffId}`,
          formData,
          { headers: { Authorization: `Bearer ${token}` } }
        );
      } else {
        await axios.post(
          "http://localhost:8000/staff/",
          formData,
          { headers: { Authorization: `Bearer ${token}` } }
        );
      }

      onClose(); // закрываем модалку после сохранения
    } catch (err) {
      console.error("Ошибка сохранения:", err.response?.data || err);
      alert("Ошибка сохранения данных");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ p: 2 }}>
      <Typography variant="h6" sx={{ mb: 2 }}>
        {isEditing ? "Редактировать сотрудника" : "Добавить сотрудника"}
      </Typography>

      <form onSubmit={handleSubmit}>
        <TextField
          label="ФИО"
          name="full_name"
          value={formData.full_name}
          onChange={handleChange}
          fullWidth
          sx={{ mb: 2 }}
          required
        />

        <TextField
          label="Телефон"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          fullWidth
          sx={{ mb: 2 }}
          required
        />

        <TextField
          label="Email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          fullWidth
          sx={{ mb: 2 }}
          required
        />

        <TextField
        label="Пароль"
        name="password"
        type="password"
        value={formData.password}
        onChange={handleChange}
        fullWidth
        sx={{ mb: 2 }}
        required={!isEditing}
      />

        <TextField
          select
          label="Должность"
          name="position"
          value={formData.position}
          onChange={handleChange}
          fullWidth
          sx={{ mb: 2 }}
          required
        >
          <MenuItem value="trainer">
    Тренер
  </MenuItem>

  <MenuItem value="administrator">
    Администратор
  </MenuItem>

  <MenuItem value="manager">
    Менеджер
  </MenuItem>
        </TextField>

        <Box sx={{ display: "flex", justifyContent: "space-between", mt: 2 }}>
          <Button variant="outlined" onClick={onClose}>
            Отмена
          </Button>
          <Button
            type="submit"
            variant="contained"
            sx={{ backgroundColor: "#f4b000" }}
            disabled={loading}
          >
            {isEditing ? "Сохранить" : "Добавить"}
          </Button>
        </Box>
      </form>
    </Box>
  );
}
