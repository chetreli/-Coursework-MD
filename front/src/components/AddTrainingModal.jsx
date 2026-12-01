import { useState, useEffect } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Button
} from "@mui/material";
import axios from "axios";

export default function AddTrainingModal({ open, onClose, halls, onCreated }) {
  const [staffList, setStaffList] = useState([]);
  const [form, setForm] = useState({
    type: "",
    hall_id: "",
    trainer_id: "",
    date: "",
    time: ""
  });

  const fetchStaff = async () => {
    try {
      const res = await axios.get("http://localhost:8000/staff");
      setStaffList(res.data);
    } catch (err) {
      console.error("Ошибка загрузки тренеров:", err);
    }
  };

  useEffect(() => {
    if (open) fetchStaff();
  }, [open]);

  const handleSubmit = async () => {
    try {
      const token = localStorage.getItem("token");

      await axios.post(
        "http://localhost:8000/admin/training",
        {
          hall_id: form.hall_id,
          trainer_id: form.trainer_id,
          type: form.type,
          date: `${form.date}T${form.time}:00`,
          duration: 60,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      onCreated();
      onClose();
      setForm({ type: "", hall_id: "", trainer_id: "", date: "", time: "" });
    } catch (err) {
      console.error("Ошибка создания тренировки:", err);
    }
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle sx={{ fontWeight: 700, textAlign: "center" }}>
        Создание тренировки
      </DialogTitle>

      <DialogContent
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: 2,
          mt: 1,
          minWidth: "450px"
        }}
      >
        <TextField
          label="Название тренировки"
          fullWidth
          value={form.type}
          onChange={(e) => setForm({ ...form, type: e.target.value })}
        />

        <FormControl fullWidth>
          <InputLabel>Зал</InputLabel>
          <Select
            value={form.hall_id}
            label="Зал"
            onChange={(e) => setForm({ ...form, hall_id: e.target.value })}
          >
            {halls.map((h) => (
              <MenuItem key={h.hall_id} value={h.hall_id}>
                {h.name}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <FormControl fullWidth>
          <InputLabel>Тренер</InputLabel>
          <Select
            value={form.trainer_id}
            label="Тренер"
            onChange={(e) => setForm({ ...form, trainer_id: e.target.value })}
          >
            {staffList.map((s) => (
              <MenuItem key={s.staff_id} value={s.staff_id}>
                {s.full_name}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <TextField
          type="date"
          label="Дата"
          InputLabelProps={{ shrink: true }}
          value={form.date}
          onChange={(e) => setForm({ ...form, date: e.target.value })}
        />

        <TextField
          type="time"
          label="Время"
          InputLabelProps={{ shrink: true }}
          value={form.time}
          onChange={(e) => setForm({ ...form, time: e.target.value })}
        />
      </DialogContent>

      <DialogActions sx={{ p: 2 }}>
        <Button
          variant="outlined"
          onClick={onClose}
          sx={{
            fontWeight: "bold",
            color:"#f4b000",
            borderColor: "#f4b000",
            "&:hover": { backgroundColor: "#fae1a3ff" }
          }}
        >
          Отмена
        </Button>

        <Button
          variant="contained"
          onClick={handleSubmit}
          sx={{
            backgroundColor: "#f4b000",
            color: "#000",
            fontWeight: "bold",
            "&:hover": { backgroundColor: "#d99a00" }
          }}
        >
          Создать
        </Button>
      </DialogActions>
    </Dialog>
  );
}
