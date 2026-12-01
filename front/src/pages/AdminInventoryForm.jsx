import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import {
  Box, TextField, Button, Paper, Typography, MenuItem
} from "@mui/material";
import axios from "axios";
import HeaderAdmin from "../components/HeaderAdmin";

export default function AdminInventoryForm() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [halls, setHalls] = useState([]);

  const [form, setForm] = useState({
    hall_id: "",
    name: "",
    quantity: "",
    condition: ""
  });

  useEffect(() => {
    // Загружаем список залов
    axios.get("http://localhost:8000/halls/")
      .then(res => setHalls(res.data));

    // Если редактируем — загружаем данные
    if (id) {
      axios.get(`http://localhost:8000/inventory/${id}`)
        .then(res => setForm(res.data));
    }
  }, [id]);

  const handleSubmit = async () => {
    try {
      if (!id) {
        await axios.post("http://localhost:8000/inventory/", form);
      } else {
        await axios.put(`http://localhost:8000/inventory/${id}`, form);
      }

      navigate("/admin/inventory");
    } catch (err) {
      console.error(err);
      alert("Ошибка сохранения");
    }
  };

  return (
    <div>
      <HeaderAdmin />

      <Box sx={{ p: 3, display: "flex", justifyContent: "center" }}>
        <Paper sx={{ p: 4, width: "600px" }}>
          <Typography variant="h5" sx={{ mb: 3 }}>
            {id ? "Редактировать оборудование" : "Добавить оборудование"}
          </Typography>

          <TextField
            fullWidth
            select
            label="Зал"
            sx={{ mb: 2 }}
            value={form.hall_id}
            onChange={(e) => setForm({ ...form, hall_id: e.target.value })}
          >
            {halls.map(hall => (
              <MenuItem key={hall.hall_id} value={hall.hall_id}>
                {hall.name}
              </MenuItem>
            ))}
          </TextField>

          <TextField
            fullWidth
            label="Название оборудования"
            sx={{ mb: 2 }}
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />

          <TextField
            fullWidth
            label="Количество"
            type="number"
            sx={{ mb: 2 }}
            value={form.quantity}
            onChange={(e) => setForm({ ...form, quantity: e.target.value })}
          />

          <TextField
            fullWidth
            label="Состояние (например: хорошее, требует ремонта)"
            sx={{ mb: 2 }}
            value={form.condition}
            onChange={(e) => setForm({ ...form, condition: e.target.value })}
          />

          <Box sx={{ display: "flex", justifyContent: "space-between" }}>
            <Button variant="outlined" onClick={() => navigate("/admin/inventory")}>
              Назад
            </Button>

            <Button variant="contained" sx={{ backgroundColor: "#f4b000" }} onClick={handleSubmit}>
              Сохранить
            </Button>
          </Box>
        </Paper>
      </Box>
    </div>
  );
}
