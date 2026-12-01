import { useEffect, useState } from "react";
import axios from "axios";
import {
  Container, Table, TableHead, TableRow, TableCell, TableBody,
  TableContainer, Paper, Typography, Box, Grid, Select, MenuItem, TextField, Button
} from "@mui/material";
import HeaderAdmin from "../components/HeaderAdmin";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

export default function FinancePage() {
  const [operations, setOperations] = useState([]);
  const [methodFilter, setMethodFilter] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [chartData, setChartData] = useState([]);

  const fetchOperations = async () => {
    try {
      const params = {};
      if (methodFilter) params.method = methodFilter;
      if (startDate) params.start_date = startDate;
      if (endDate) params.end_date = endDate;

      const res = await axios.get("http://localhost:8000/financial/", { params });
      setOperations(res.data);
      prepareChart(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchOperations();
  }, []);

  const handleFilter = () => {
    fetchOperations();
  };

  // Подготовка данных для графика
  const prepareChart = (data) => {
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();

    // сгруппировать по дате
    const dailyTotals = {};

    data.forEach(op => {
      const dateObj = new Date(op.date);
      if (dateObj.getMonth() === currentMonth && dateObj.getFullYear() === currentYear) {
        const day = dateObj.getDate();
        if (!dailyTotals[day]) dailyTotals[day] = 0;
        dailyTotals[day] += op.amount;
      }
    });

    const chartArray = Object.keys(dailyTotals).map(day => ({
      day,
      amount: dailyTotals[day],
    }));

    // Сортировка по дню
    chartArray.sort((a, b) => a.day - b.day);
    setChartData(chartArray);
  };

  return (
    <div className="page-container">
      <HeaderAdmin />

      <Container maxWidth={false} sx={{ py: 5, maxWidth: "1500px", mx: "auto" }}>
        <Typography variant="h4" sx={{ mb: 3, fontWeight: "bold" }}>
          Финансовые операции
        </Typography>

        {/* График доходов */}
        <Box sx={{ mb: 5, height: 320 }}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" label={{ value: "День месяца", position: "insideBottom", offset: -2 }} />
              <YAxis label={{ value: "Сумма (₽)", angle: -90, position: "insideLeft" }} />
              <Tooltip formatter={(value) => `${value.toLocaleString()} ₽`} />
              <Line type="monotone" dataKey="amount" stroke="#f4b000" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </Box>

        {/* Фильтры */}
        <Grid container spacing={2} sx={{ mb: 5 }}>
          <Grid item>
            <TextField
              label="Дата с"
              type="date"
              InputLabelProps={{ shrink: true }}
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
            />
          </Grid>
          <Grid item>
            <TextField
              label="Дата по"
              type="date"
              InputLabelProps={{ shrink: true }}
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
            />
          </Grid>
          <Grid item>
            <Select
              value={methodFilter}
              displayEmpty
              onChange={(e) => setMethodFilter(e.target.value)}
            >
              <MenuItem value="">Все методы</MenuItem>
              <MenuItem value="Карта">Карта</MenuItem>
              <MenuItem value="Наличные">Наличные</MenuItem>
            </Select>
          </Grid>
          <Grid item>
            <Button variant="contained" onClick={handleFilter} sx={{ backgroundColor: "#f4b000", mb: 2 }}>Применить фильтры</Button>
          </Grid>
        </Grid>

        {/* Таблица */}
        <TableContainer component={Paper} sx={{ borderRadius: 2 }}>
          <Table>
            <TableHead>
              <TableRow sx={{ backgroundColor: "rgba(244,176,0,0.2)" }}>
                <TableCell><strong>ID</strong></TableCell>
                <TableCell><strong>Дата</strong></TableCell>
                <TableCell><strong>Клиент</strong></TableCell>
                <TableCell><strong>Метод оплаты</strong></TableCell>
                <TableCell align="right"><strong>Сумма (₽)</strong></TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {operations.map((op) => (
                <TableRow key={op.operation_id} hover>
                  <TableCell>{op.operation_id}</TableCell>
                  <TableCell>{new Date(op.date).toLocaleDateString()}</TableCell>
                  <TableCell>{op.user}</TableCell>
                  <TableCell>{op.payment_method}</TableCell>
                  <TableCell align="right">{op.amount.toLocaleString()}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>

        {/* Итоговая сумма */}
        <Box sx={{ mt: 3, textAlign: "right" }}>
          <Typography variant="h6" sx={{ fontWeight: "bold" }}>
            Итого за период:{" "}
            <span style={{ color: "#f4b000" }}>
              {operations.reduce((sum, op) => sum + op.amount, 0).toLocaleString()} ₽
            </span>
          </Typography>
        </Box>
      </Container>
    </div>
  );
}
