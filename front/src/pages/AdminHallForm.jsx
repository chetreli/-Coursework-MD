import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { Box, TextField, Button, Paper, Typography } from "@mui/material";
import axios from "axios";
import HeaderAdmin from "../components/HeaderAdmin";

export default function AdminHallForm() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    capacity: "",
    description: ""
  });

  useEffect(() => {
    if (!id) return;

    axios.get(`http://localhost:8000/halls/${id}`)
      .then(res => setForm(res.data))
      .catch(() => alert("Зал не найден"));
  }, [id]);

  const handleSubmit = async () => {
    try {
      if (!id) {
        await axios.post("http://localhost:8000/halls/", form);
      } else {
        await axios.put(`http://localhost:8000/halls/${id}`, form);
      }

      navigate("/admin/halls");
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
            {id ? "Редактировать зал" : "Добавить новый зал"}
          </Typography>

          <TextField
            fullWidth
            label="Название"
            sx={{ mb: 2 }}
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />

          <TextField
            fullWidth
            type="number"
            label="Вместимость"
            sx={{ mb: 2 }}
            value={form.capacity}
            onChange={(e) => setForm({ ...form, capacity: e.target.value })}
          />

          <TextField
            fullWidth
            label="Описание"
            multiline
            rows={4}
            sx={{ mb: 2 }}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />

          <Box sx={{ display: "flex", justifyContent: "space-between" }}>
            <Button variant="outlined" onClick={() => navigate("/admin/halls")}>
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
