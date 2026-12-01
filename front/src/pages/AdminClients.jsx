import { useEffect, useState, useCallback } from "react";
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Dialog,
  DialogTitle,
  DialogContent,
} from "@mui/material";
import axios from "axios";
import HeaderAdmin from "../components/HeaderAdmin";
import ClientModal from "../components/ClientModal";

export default function AdminClients() {
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingClient, setEditingClient] = useState(null);

  const token = localStorage.getItem("token");

  const fetchClients = useCallback(async () => {
    try {
      setLoading(true);
      const res = await axios.get("http://localhost:8000/admin/clients/", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setClients(res.data);
    } catch (err) {
      console.error("Ошибка загрузки клиентов:", err);
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    fetchClients();
  }, [fetchClients]);

  const handleDelete = async (id) => {
    if (!window.confirm("Удалить клиента?")) return;
    try {
      await axios.delete(`http://localhost:8000/admin/clients/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setClients((prev) => prev.filter((c) => c.client_id !== id));
    } catch (err) {
      console.error("Ошибка удаления:", err);
      alert("Не удалось удалить клиента");
    }
  };

  const handleEdit = (client) => {
    setEditingClient(client);
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setEditingClient(null);
    fetchClients();
  };

  return (
    <div>
      <HeaderAdmin />

      <Box
        sx={{
          padding: "30px",
          minHeight: "100vh",
          background: "linear-gradient(135deg, #fdfbfb 0%, #ebedee 100%)",
          position: "relative",
        }}
      >
        {/* фоновые волны */}
        <Box
          sx={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            background:
              "radial-gradient(circle at 20% 20%, rgba(244,176,0,0.1), transparent 50%)," +
              "radial-gradient(circle at 80% 80%, rgba(244,176,0,0.1), transparent 50%)",
            zIndex: 0,
          }}
        />

        <Box sx={{ position: "relative", zIndex: 1 }}>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              mb: 3,
              alignItems: "center",
            }}
          >
            <Typography
              variant="h5"
              sx={{
                fontWeight: "bold",
                color: "#333",
                textShadow: "1px 1px 2px rgba(0,0,0,0.1)",
              }}
            >
              Клиенты
            </Typography>

            <Button
              variant="contained"
              sx={{
                backgroundColor: "#f4b000",
                color: "white",
                "&:hover": { backgroundColor: "#e6a600" },
                borderRadius: 2,
                fontWeight: "bold",
              }}
              onClick={() => { setEditingClient(null); setModalOpen(true); }}
            >
              Добавить клиента
            </Button>
          </Box>

          <Card
            sx={{
              borderRadius: 4,
              boxShadow: "0 12px 24px rgba(0,0,0,0.1)",
              overflow: "hidden",
            }}
          >
            <CardContent>
              {loading ? (
                <Typography>Загрузка...</Typography>
              ) : (
                <TableContainer component={Paper} sx={{ boxShadow: "none" }}>
                  <Table>
                    <TableHead
                      sx={{
                        backgroundColor: "#f4b000",
                        "& th": { color: "#000", fontWeight: "bold" },
                      }}
                    >
                      <TableRow>
                        <TableCell>ФИО</TableCell>
                        <TableCell>Дата рождения</TableCell>
                        <TableCell>Телефон</TableCell>
                        <TableCell>Email</TableCell>
                        <TableCell>BMI</TableCell>
                        <TableCell>Дата регистрации</TableCell>
                        <TableCell>Абонемент</TableCell>
                        <TableCell>Окончание абонемента</TableCell>
                        <TableCell>Действия</TableCell>
                      </TableRow>
                    </TableHead>

                    <TableBody>
                      {clients.length === 0 ? (
                        <TableRow>
                          <TableCell colSpan={9} align="center">
                            Нет клиентов
                          </TableCell>
                        </TableRow>
                      ) : (
                        clients.map((client) => (
                          <TableRow
                            key={client.client_id}
                            sx={{
                              transition: "background 0.3s, transform 0.3s",
                              "&:hover": {
                                backgroundColor: "rgba(244,176,0,0.1)",
                                transform: "translateX(5px)",
                              },
                            }}
                          >
                            <TableCell>{client.full_name}</TableCell>
                            <TableCell>{client.birth_date || "-"}</TableCell>
                            <TableCell>{client.phone}</TableCell>
                            <TableCell>{client.email}</TableCell>
                            <TableCell>{client.body_mass_index || "-"}</TableCell>
                            <TableCell>{client.registration_date}</TableCell>
                            <TableCell>{client.subscription_name || "-"}</TableCell>

                            <TableCell>
                              {client.enddate
                                ? new Date(
                                    client.enddate
                                      .split("-")
                                      .reverse()
                                      .join("-")
                                  ).toLocaleDateString("ru-RU")
                                : "-"}
                            </TableCell>

                            <TableCell sx={{ display: "flex", gap: 1 }}>
                              <Button
                                variant="outlined"
                                onClick={() => handleEdit(client)}
                                sx={{
                                  textTransform: "none",
                                  fontWeight: "bold",
                                }}
                              >
                                Редактировать
                              </Button>

                              <Button
                                variant="outlined"
                                color="error"
                                onClick={() => handleDelete(client.client_id)}
                                sx={{ textTransform: "none", fontWeight: "bold" }}
                              >
                                Удалить
                              </Button>
                            </TableCell>
                          </TableRow>
                        ))
                      )}
                    </TableBody>
                  </Table>
                </TableContainer>
              )}
            </CardContent>
          </Card>
        </Box>
      </Box>

      <Dialog open={modalOpen} onClose={handleCloseModal} fullWidth maxWidth="sm">
        <DialogTitle>
          {editingClient ? "Редактировать клиента" : "Добавить клиента"}
        </DialogTitle>
        <DialogContent>
          <ClientModal
            open={modalOpen}
            onClose={handleCloseModal}
            client={editingClient}
            onSaved={fetchClients}
          />
        </DialogContent>
      </Dialog>
    </div>
  );
}
