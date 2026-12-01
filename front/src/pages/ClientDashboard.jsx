import { useState, useEffect } from "react";
import axios from "axios";
import Header from "../components/Header";
import {
  Grid,
  Card,
  CardContent,
  Avatar,
  Typography,
  Divider,
  List,
  ListItem,
  ListItemText,
  Box,
} from "@mui/material";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function ClientDashboard() {
  const [client, setClient] = useState(null);
  const clientId = localStorage.getItem("client_id");
  const [avatar] = useState("https://i.pravatar.cc/150");
  const [trainings, setTrainings] = useState([]);
  const [bmiData, setBmiData] = useState([]);

  useEffect(() => {
    if (!clientId) return;

    axios.get(`http://localhost:8000/clients/${clientId}`)
      .then((res) => {
        setClient(res.data);

        const bmiChart = [];
        const today = new Date();
        for (let i = 11; i >= 0; i--) {
          const month = new Date(today.getFullYear(), today.getMonth() - i, 1);
          bmiChart.push({
            month: month.toLocaleString("default", { month: "short" }),
            bmi: res.data.body_mass_index || 0,
          });
        }
        setBmiData(bmiChart);
      })
      .catch((err) => console.error("Ошибка загрузки клиента:", err));

    axios.get(`http://localhost:8000/trainings/client/${clientId}`)
      .then((res) => setTrainings(res.data))
      .catch((err) => console.error("Ошибка загрузки тренировок:", err));
  }, [clientId]);

  if (!client) return <p>Загрузка данных...</p>;

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "linear-gradient(160deg, #f0f2f5 0%, #e0e5ec 100%)",
        pb: 5,
      }}
    >
      <Header />

      <Grid
        container
        spacing={3}
        sx={{ padding: 3, maxWidth: 1200, margin: "0 auto" }}
      >
        {/* Профиль */}
        <Grid item xs={12} md={4}>
          <Card
            sx={{
              borderRadius: 4,
              p: 2,
              textAlign: "center",
              boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
              transition: "transform 0.3s, box-shadow 0.3s",
              "&:hover": { transform: "translateY(-5px)", boxShadow: "0 16px 40px rgba(0,0,0,0.2)" },
            }}
          >
            <Avatar
              src={avatar}
              sx={{
                width: 160,
                height: 160,
                margin: "0 auto 15px auto",
                border: "4px solid #f4b000",
              }}
            />
            <Typography
              variant="h5"
              sx={{
                fontWeight: 700,
                background: "linear-gradient(90deg, #f4b000, #f9d976)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                mb: 1,
              }}
            >
              {client.full_name}
            </Typography>
            <Divider sx={{ my: 2 }} />
            <Typography variant="body1" sx={{ mb: 0.5 }}>
              <strong>Дата рождения:</strong> {client.birth_date}
            </Typography>
            <Typography variant="body1" sx={{ mb: 0.5 }}>
              <strong>Телефон:</strong> {client.phone}
            </Typography>
            <Typography variant="body1">
              <strong>Email:</strong> {client.email}
            </Typography>
          </Card>
        </Grid>

        {/* Тренировки и график BMI */}
        <Grid item xs={12} md={8}>

          {/* Ближайшие тренировки */}
          <Card
            sx={{
              borderRadius: 4,
              mb: 3,
              boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
              transition: "transform 0.3s, box-shadow 0.3s",
              "&:hover": { transform: "translateY(-5px)", boxShadow: "0 16px 40px rgba(0,0,0,0.2)" },
            }}
          >
            <CardContent>
              <Typography
                variant="h6"
                sx={{
                  fontWeight: 700,
                  mb: 2,
                  background: "linear-gradient(90deg, #f4b000, #f9d976)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Ближайшие тренировки
              </Typography>

              {trainings.length === 0 ? (
                <Typography sx={{ fontStyle: "italic", color: "text.secondary", width: 500 }}>
                  Ближайших тренировок нет
                </Typography>
              ) : (
                <List sx={{ "& .MuiListItem-root:hover": { backgroundColor: "#fff3cd", borderRadius: 1 } }}>
                  {trainings.map((t, i) => (
                    <ListItem key={i} sx={{ paddingLeft: 0 }}>
                      <ListItemText
                        primary={`${new Date(t.date).toLocaleDateString()} — ${new Date(
                          t.date
                        ).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}`}
                        secondary={t.type}
                      />
                    </ListItem>
                  ))}
                </List>
              )}
            </CardContent>
          </Card>

          {/* График BMI */}
          <Card
            sx={{
              borderRadius: 4,
              boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
              transition: "transform 0.3s, box-shadow 0.3s",
              "&:hover": { transform: "translateY(-5px)", boxShadow: "0 16px 40px rgba(0,0,0,0.2)" },
            }}
          >
            <CardContent>
              <Typography
                variant="h6"
                sx={{
                  fontWeight: 700,
                  mb: 2,
                  background: "linear-gradient(90deg, #f4b000, #f9d976)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                BMI за последний год
              </Typography>

              <Box sx={{ height: 300, width: 700 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={bmiData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" label={{ value: "Месяц", position: "insideBottom", offset: -5 }} />
                    <YAxis label={{ value: "BMI", angle: -90, position: "insideLeft" }} />
                    <Tooltip formatter={(value) => value.toFixed(1)} />
                    <Line type="monotone" dataKey="bmi" stroke="#f4b000" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </Box>
            </CardContent>
          </Card>

        </Grid>
      </Grid>
    </Box>
  );
}
