import { useEffect, useState } from "react";
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  Grid,
} from "@mui/material";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import HeaderAdmin from "../components/HeaderAdmin";

export default function AdminInventory() {
  const [items, setItems] = useState([]);
  const navigate = useNavigate();

  const fetchInventory = async () => {
    try {
      const res = await axios.get("http://localhost:8000/inventory/");
      setItems(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchInventory();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Удалить оборудование?")) return;
    await axios.delete(`http://localhost:8000/inventory/${id}`);
    fetchInventory();
  };

  return (
    <div>
      <HeaderAdmin />

      <Box
        sx={{
          padding: 3,
          minHeight: "100vh",
          background: "linear-gradient(135deg, #f0f2f5 0%, #e0e5ec 100%)",
        }}
      >
        <Box sx={{ display: "flex", justifyContent: "space-between", mb: 3 }}>
          <Typography variant="h4" sx={{ fontWeight: "bold", color: "#333" }}>
            Оборудование
          </Typography>

          <Button
            variant="contained"
            sx={{
              backgroundColor: "#f4b000",
              "&:hover": { backgroundColor: "#e6a600" },
              borderRadius: 2,
              fontWeight: "bold",
            }}
            onClick={() => navigate("/admin/inventory/create")}
          >
            Добавить оборудование
          </Button>
        </Box>

        <Grid container spacing={3}>
          {items.length === 0 ? (
            <Typography sx={{ mt: 5, color: "#555" }}>
              Оборудование отсутствует
            </Typography>
          ) : (
            items.map((item) => (
              <Grid item xs={12} sm={6} md={4} key={item.inventory_id}>
                <Card
                  sx={{
                    borderRadius: 4,
                    boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
                    transition: "all 0.3s",
                    "&:hover": {
                      transform: "translateY(-5px)",
                      boxShadow: "0 16px 40px rgba(0,0,0,0.2)",
                    },
                  }}
                >
                  <CardContent>
                    <Typography
                      variant="h6"
                      sx={{
                        fontWeight: "bold",
                        mb: 1,
                        background: "linear-gradient(90deg, #f4b000, #f9d976)",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                      }}
                    >
                      {item.name}
                    </Typography>

                    <Typography variant="body2" sx={{ mb: 0.5 }}>
                      <strong>Количество:</strong> {item.quantity}
                    </Typography>
                    <Typography variant="body2" sx={{ mb: 0.5 }}>
                      <strong>Состояние:</strong> {item.condition}
                    </Typography>
                    <Typography variant="body2" sx={{ mb: 2 }}>
                      <strong>Зал:</strong> {item.hall_name || `Зал ${item.hall_id}`}
                    </Typography>

                    <Box sx={{ display: "flex", gap: 1 }}>
                      <Button
                        variant="contained"
                        size="small"
                        sx={{
                          flex: 1,
                          backgroundColor: "#f4b000",
                          "&:hover": { backgroundColor: "#e6a600" },
                          textTransform: "none",
                          fontWeight: "bold",
                        }}
                        onClick={() =>
                          navigate(`/admin/inventory/${item.inventory_id}`)
                        }
                      >
                        Редактировать
                      </Button>
                      <Button
                        variant="outlined"
                        size="small"
                        color="error"
                        sx={{
                          flex: 1,
                          textTransform: "none",
                          fontWeight: "bold",
                        }}
                        onClick={() => handleDelete(item.inventory_id)}
                      >
                        Удалить
                      </Button>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            ))
          )}
        </Grid>
      </Box>
    </div>
  );
}
