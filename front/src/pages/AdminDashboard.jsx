import { useEffect, useState, useCallback } from "react";
import {
  Grid,
  Card,
  CardContent,
  Typography,
  Box,
  TextField,
  CircularProgress,
  Button,
} from "@mui/material";
import HeaderAdmin from "../components/HeaderAdmin";
import axios from "axios";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

export default function AdminDashboard() {
  const [subscriptionsData, setSubscriptionsData] = useState([]);
  const [trainingsData, setTrainingsData] = useState([]);
  const [topTrainers, setTopTrainers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [loadingTrainers, setLoadingTrainers] = useState(false);

  const [startDate, setStartDate] = useState("2025-01-01");
  const [endDate, setEndDate] = useState(new Date().toISOString().slice(0, 10));

  const token = localStorage.getItem("token");

  const fetchData = useCallback(async () => {
  if (!token) return;
  setLoading(true);

  try {
    const [subRes, trRes] = await Promise.all([
      axios.get(
        `http://localhost:8000/admin/subscriptions/count?start_date=${startDate}&end_date=${endDate}`,
        { headers: { Authorization: `Bearer ${token}` } }
      ),
      axios.get(
        `http://localhost:8000/admin/trainings/count?start_date=${startDate}&end_date=${endDate}`,
        { headers: { Authorization: `Bearer ${token}` } }
      ),
    ]);

    setSubscriptionsData([{ date: startDate, count: subRes.data.count }, { date: endDate, count: subRes.data.count }]);
    setTrainingsData([{ date: startDate, count: trRes.data.count }, { date: endDate, count: trRes.data.count }]);
  } catch (err) {
    console.error("Ошибка загрузки данных:", err);
  } finally {
    setLoading(false);
  }
}, [startDate, endDate, token]);

const fetchTopTrainers = useCallback(async () => {
  if (!token) return;
  setLoadingTrainers(true);

  try {
    const res = await axios.get("http://localhost:8000/admin/trainers/top", {
      headers: { Authorization: `Bearer ${token}` },
    });
    setTopTrainers(res.data);
  } catch (err) {
    console.error("Ошибка загрузки топ-тренеров:", err);
  } finally {
    setLoadingTrainers(false);
  }
}, [token]);

useEffect(() => {
  fetchData();
  fetchTopTrainers();
}, [fetchData, fetchTopTrainers]);

  return (
    <div>
      <HeaderAdmin />

      <Box sx={{ padding: "30px" }}>
        <Box sx={{ display: "flex", gap: 2, mb: 4, alignItems: "center" }}>
          <TextField
            label="С"
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            InputLabelProps={{ shrink: true }}
          />
          <TextField
            label="По"
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            InputLabelProps={{ shrink: true }}
          />
          <Button
            variant="contained"
            sx={{ backgroundColor: "#f4b000" }}
            onClick={() => {
              fetchData();
              fetchTopTrainers();
            }}
          >
            Применить
          </Button>
        </Box>

        <Grid container spacing={4}>
          <Grid item xs={12} md={8} container spacing={4}>
            <Grid item xs={12}>
              <Card>
                <CardContent>
                  <Typography variant="h6" sx={{ mb: 2 }}>
                    Проданные абонементы
                  </Typography>
                  {loading ? (
                    <Box sx={{ display: "flex", justifyContent: "center", mt: 10 }}>
                      <CircularProgress />
                    </Box>
                  ) : (
                    <ResponsiveContainer width={600} height={300}>
                      <LineChart data={subscriptionsData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="date" />
                        <YAxis />
                        <Tooltip />
                        <Line
                          type="monotone"
                          dataKey="count"
                          stroke="#f4b000"
                          strokeWidth={3}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  )}
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12}>
              <Card>
                <CardContent>
                  <Typography variant="h6" sx={{ mb: 2 }}>
                    Проведённые тренировки
                  </Typography>
                  {loading ? (
                    <Box sx={{ display: "flex", justifyContent: "center", mt: 10 }}>
                      <CircularProgress />
                    </Box>
                  ) : (
                    <ResponsiveContainer width={600} height={300}>
                      <LineChart data={trainingsData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="date" />
                        <YAxis />
                        <Tooltip />
                        <Line
                          type="monotone"
                          dataKey="count"
                          stroke="#4caf50"
                          strokeWidth={3}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  )}
                </CardContent>
              </Card>
            </Grid>
          </Grid>

          <Grid item xs={12} md={4}>
            <Card>
              <CardContent>
                <Typography variant="h6" sx={{ mb: 2 }}>
                  Топ тренеров
                </Typography>
                {loadingTrainers ? (
                  <Box sx={{ display: "flex", justifyContent: "center", mt: 10 }}>
                    <CircularProgress />
                  </Box>
                ) : topTrainers.length === 0 ? (
                  <Typography>Нет данных</Typography>
                ) : (
                  topTrainers.map((trainer, index) => (
                    <Box key={trainer.staff_id} sx={{ mb: 1 }}>
                      <Typography>
                        {index + 1}. {trainer.full_name} — {trainer.trainings_count} тренировок
                      </Typography>
                    </Box>
                  ))
                )}
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Box>
    </div>
  );
}
