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
import AdminStaffForm from "./AdminStaffForm";

export default function AdminStaff() {
  const [staff, setStaff] = useState([]);
  const [loading, setLoading] = useState(false);
  const [openModal, setOpenModal] = useState(false);
  const [editingStaffId, setEditingStaffId] = useState(null);

  const token = localStorage.getItem("token");

  const fetchStaff = useCallback(async () => {
    try {
      setLoading(true);
      const res = await axios.get("http://localhost:8000/staff/", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setStaff(res.data);
    } catch (err) {
      console.error("Ошибка загрузки персонала:", err);
    } finally {
      setLoading(false);
    }
  }, [token]);

  const deleteStaff = async (id) => {
    if (!window.confirm("Удалить сотрудника?")) return;

    try {
      await axios.delete(`http://localhost:8000/staff/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setStaff((prev) => prev.filter((s) => s.staff_id !== id));
    } catch (err) {
      console.error("Ошибка удаления:", err);
      alert("Не удалось удалить сотрудника");
    }
  };

  useEffect(() => {
    fetchStaff();
  }, [fetchStaff]);

  const handleOpenModal = (staffId = null) => {
    setEditingStaffId(staffId);
    setOpenModal(true);
  };

  const handleCloseModal = () => {
    setOpenModal(false);
    setEditingStaffId(null);
    fetchStaff();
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
        {/* Фоновые волны */}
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
              Персонал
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
              onClick={() => handleOpenModal()}
            >
              Добавить сотрудника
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
                        "& th": { color: "#000", fontWeight: "bold" }, // черный текст
                      }}
                    >
                      <TableRow>
                        <TableCell>ФИО</TableCell>
                        <TableCell>Должность</TableCell>
                        <TableCell>Email</TableCell>
                        <TableCell>Телефон</TableCell>
                        <TableCell>Действия</TableCell>
                      </TableRow>
                    </TableHead>

                    <TableBody>
                      {staff.length === 0 ? (
                        <TableRow>
                          <TableCell colSpan={5} align="center">
                            Нет сотрудников
                          </TableCell>
                        </TableRow>
                      ) : (
                        staff.map((s) => (
                          <TableRow
                            key={s.staff_id}
                            sx={{
                              transition: "background 0.3s, transform 0.3s",
                              "&:hover": {
                                backgroundColor: "rgba(244, 176, 0, 0.1)",
                                transform: "translateX(5px)",
                              },
                            }}
                          >
                            <TableCell>{s.full_name}</TableCell>
                            <TableCell>{s.position || "-"}</TableCell>
                            <TableCell>{s.email}</TableCell>
                            <TableCell>{s.phone}</TableCell>

                            <TableCell sx={{ display: "flex", gap: 1 }}>
                              <Button
                                variant="outlined"
                                onClick={() => handleOpenModal(s.staff_id)}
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
                                onClick={() => deleteStaff(s.staff_id)}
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

      <Dialog open={openModal} onClose={handleCloseModal} fullWidth maxWidth="sm">
        <DialogTitle>
          {editingStaffId ? "Редактировать сотрудника" : "Добавить сотрудника"}
        </DialogTitle>
        <DialogContent>
          <AdminStaffForm staffId={editingStaffId} onClose={handleCloseModal} />
        </DialogContent>
      </Dialog>
    </div>
  );
}
