import { useState, useEffect } from "react";
import { Dialog, DialogTitle, DialogContent, DialogActions, TextField, Button, Select, MenuItem, FormControl, InputLabel } from "@mui/material";
import axios from "axios";
import PhoneInput from "react-phone-input-2";

export default function ClientModal({ open, onClose, onSaved, client }) {
  const [subscriptions, setSubscriptions] = useState([]);
    const [form, setForm] = useState({
    full_name: "",
    birth_date: "",
    body_mass_index: "",
    phone: "",
    email: "",
    password: ""
  });

  useEffect(() => {
    const fetchSubscriptions = async () => {
      const res = await axios.get("http://localhost:8000/subscriptions/");
      setSubscriptions(res.data);
    };
    fetchSubscriptions();
  }, []);

  useEffect(() => {
    if (client) {
      setForm({
        full_name: client.full_name || "",
        birth_date: client.birth_date || "",
        body_mass_index: client.body_mass_index || "",
        phone: client.phone || "",
        email: client.email || "",
        password: "",
        subscription_type_id: client.subscription_type_id || "",
        start_date: "",
        end_date: ""
      });
    } else {
      setForm({
        full_name: "",
        birth_date: "",
        body_mass_index: "",
        phone: "",
        email: "",
        password: "",
        subscription_type_id: ""
      });
    }
  }, [client]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = async () => {
  try {
    const token = localStorage.getItem("token");
    const payload = { ...form, body_mass_index: parseFloat(form.body_mass_index) || null };

    if (client) {
      await axios.put(`http://localhost:8000/admin/clients/${client.client_id}`, payload, {
        headers: { Authorization: `Bearer ${token}` }
      });
    } else {
      await axios.post("http://localhost:8000/admin/clients/", {
  ...form,
  subscription_type_id: form.subscription_type_id
}, {
  headers: { Authorization: `Bearer ${token}` }
});
    }
    onSaved();
    onClose();
  } catch (err) {
    console.error("Ошибка сохранения клиента:", err.response?.data || err.message);
  }
};

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>{client ? "Редактировать клиента" : "Добавить клиента"}</DialogTitle>
      <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 1 }}>
        <TextField label="ФИО" name="full_name" value={form.full_name} onChange={handleChange} fullWidth />
        <TextField label="Дата рождения" type="date" name="birth_date" value={form.birth_date} onChange={handleChange} fullWidth InputLabelProps={{ shrink: true }} />
        <TextField label="BMI" name="body_mass_index" value={form.body_mass_index} onChange={handleChange} fullWidth />
        <PhoneInput country={"ru"} value={form.phone} onChange={(value) => setForm(prev => ({ ...prev, phone: value }))} nputStyle={{
            width: "300px",
            height: "56px", 
            fontSize: "16px",
            padding: "0 14px",
            borderRadius: "4px",
            border: "1px solid rgba(0, 0, 0, 0.23)",
            outline: "none",
          }} />
        <TextField label="Email" name="email" value={form.email} onChange={handleChange} fullWidth />
        <TextField label="Пароль" name="password" value={form.password} onChange={handleChange} type="password" fullWidth />

        <FormControl fullWidth>
          <InputLabel>Абонемент</InputLabel>
          <Select name="subscription_type_id" value={form.subscription_type_id} onChange={handleChange} label="Абонемент">
            {subscriptions.map(s => (
              <MenuItem key={s.type_id} value={s.type_id}>{s.name}</MenuItem>
            ))}
          </Select>
        </FormControl>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} color="secondary">Отмена</Button>
        <Button onClick={handleSave} variant="contained" color="primary">{client ? "Сохранить" : "Добавить"}</Button>
      </DialogActions>
    </Dialog>
  );
}
