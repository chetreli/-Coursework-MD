import { useEffect, useState, useCallback } from "react";
import { Box, Card, CardContent, Typography, Select, MenuItem, FormControl, InputLabel, Button } from "@mui/material";
import axios from "axios";
import HeaderAdmin from "../components/HeaderAdmin";
import AddTrainingModal from "../components/AddTrainingModal";
import TrainingCard from "../components/TrainingCard";

export default function AdminClasses() {
  const [halls, setHalls] = useState([]);
  const [selectedHall, setSelectedHall] = useState("");
  const [classesData, setClassesData] = useState([]);
  const [startDate, setStartDate] = useState(new Date().toISOString().slice(0, 10));
  const [endDate, setEndDate] = useState(new Date(Date.now() + 6*24*60*60*1000).toISOString().slice(0,10));
  const hours = Array.from({ length: 13 }, (_, i) => 9 + i);
  const [showCreateModal, setShowCreateModal] = useState(false);

  const [weekStart, setWeekStart] = useState(() => {
    const today = new Date();
    const day = today.getDay();
    const diffToMonday = day === 0 ? -6 : 1 - day;
    const monday = new Date(today);
    monday.setDate(today.getDate() + diffToMonday);
    return monday;
  });

  const formatDate = (date) => {
    const d = date.getDate().toString().padStart(2, '0');
    const m = (date.getMonth() + 1).toString().padStart(2, '0');
    return `${d}-${m}`;
  };

  const prevWeek = () => {
    const prev = new Date(weekStart);
    prev.setDate(prev.getDate() - 7);
    setWeekStart(prev);
  };

  const nextWeek = () => {
    const next = new Date(weekStart);
    next.setDate(next.getDate() + 7);
    setWeekStart(next);
  };

  const fetchHalls = async () => {
    try {
      const res = await axios.get("http://localhost:8000/halls");
      setHalls(res.data);
      if(res.data.length > 0) setSelectedHall(res.data[0].hall_id);
    } catch(err) {
      console.error("Ошибка загрузки залов:", err);
    }
  };

  const fetchClasses = useCallback(async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get(`http://localhost:8000/admin/training?hall_id=${selectedHall}&start_date=${startDate}&end_date=${endDate}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setClassesData(res.data);
    } catch(err) {
      console.error("Ошибка загрузки занятий:", err);
    }
  }, [selectedHall, startDate, endDate]);

  useEffect(() => { fetchHalls(); }, []);

  useEffect(() => {
    const start = new Date(weekStart);
    const end = new Date(weekStart);
    end.setDate(start.getDate() + 6);
    setStartDate(start.toISOString().slice(0, 10));
    setEndDate(end.toISOString().slice(0, 10));
  }, [weekStart]);

  useEffect(() => {
    if(selectedHall) fetchClasses();
  }, [selectedHall, fetchClasses]);


  return (
    <div>
      <HeaderAdmin />

      <Box sx={{ padding: 3 }}>
        <Box sx={{ display: 'flex', gap: 2, mb: 3 }}>
          <FormControl sx={{ minWidth: 150 }}>
            <InputLabel>Зал</InputLabel>
            <Select
              value={selectedHall}
              label="Зал"
              onChange={(e) => setSelectedHall(e.target.value)}
            >
              {halls.map(h => <MenuItem key={h.hall_id} value={h.hall_id}>{h.name}</MenuItem>)}
            </Select>
          </FormControl>

          <Box sx={{ display: 'flex', gap: 2, mb: 3, alignItems: 'center' }}>
            <Button 
              onClick={prevWeek} 
              sx={{ backgroundColor: '#f4b000', color: '#fff', minWidth: '40px', height: '40px', fontWeight: 'bold' }}
            >←</Button>

            <Box sx={{ display: 'flex', alignItems: 'center', fontWeight: 600, fontSize: '16px' }}>
              {weekStart && `${formatDate(weekStart)} - ${formatDate(new Date(weekStart.getTime() + 6*24*60*60*1000))}`}
            </Box>

            <Button 
              onClick={nextWeek} 
              sx={{ backgroundColor: '#f4b000', color: '#fff', minWidth: '40px', height: '40px', fontWeight: 'bold' }}
            >→</Button>

            <Button
              sx={{
              backgroundColor: '#4caf50',
              color: '#fff',
              minWidth: '40px',
              height: '40px',
              fontWeight: 'bold'
               }}
              onClick={() => setShowCreateModal(true)}
              >+</Button>
          </Box>
        </Box>

        <AddTrainingModal
          open={showCreateModal}
          onClose={() => setShowCreateModal(false)}
          halls={halls}
          onCreated={fetchClasses}
          />

        <Box sx={{ display: 'grid', gridTemplateColumns: `60px repeat(${7}, 1fr)`, border: '1px solid #ccc' }}>
          <Box sx={{ borderRight: '1px solid #ccc', borderBottom: '1px solid #ccc' }}></Box>
          {Array.from({ length: 7 }).map((_, i) => {
            const dateObj = new Date(new Date(startDate).getTime() + i*24*60*60*1000);
            const formattedDate = `${String(dateObj.getDate()).padStart(2, '0')}-${String(dateObj.getMonth()+1).padStart(2, '0')}`;
            return (
              <Box key={i} sx={{ borderRight: '1px solid #ccc', borderBottom: '1px solid #ccc', textAlign: 'center', fontWeight: 600 }}>
                {formattedDate}
              </Box>
            );
          })}

          {hours.map(hour => (
            <>
              <Box key={`time-${hour}`} sx={{ borderRight: '1px solid #ccc', borderBottom: '1px solid #ccc', textAlign: 'center', fontWeight: 500 }}>
                {hour}:00
              </Box>

              {Array.from({ length: 7 }).map((_, dayIndex) => {
                const cellDate = new Date(startDate);
                cellDate.setDate(cellDate.getDate() + dayIndex);
                const cellDayStr = `${cellDate.getFullYear()}-${String(cellDate.getMonth()+1).padStart(2,'0')}-${String(cellDate.getDate()).padStart(2,'0')}`;

                const classesAtTime = classesData.filter(c => {
                  const classDate = new Date(c.date);
                  const classDay = `${classDate.getFullYear()}-${String(classDate.getMonth()+1).padStart(2,'0')}-${String(classDate.getDate()).padStart(2,'0')}`;
                  const classHour = classDate.getHours();
                  return classDay === cellDayStr && classHour === hour;
                });

                return (
                  <Box key={`${hour}-${dayIndex}`} sx={{ borderRight: '1px solid #ccc', borderBottom: '1px solid #ccc', minHeight: 60, position: 'relative' }}>
                    {/* {classesAtTime.map((cls, idx) => (
                      <Card key={idx} sx={{
                        position: 'absolute',
                        width: '90%',
                        height: `${80 / classesAtTime.length}%`,
                        top: `${10 + idx * (80 / classesAtTime.length)}%`,
                        left: '5%',
                        backgroundColor: randomColor()
                      }}>
                        <CardContent sx={{ p: 1 }}>
                          <Typography variant="body2">{cls.type}</Typography>
                          <Typography variant="caption">{cls.trainer}</Typography>
                        </CardContent>
                      </Card>
                    ))} */}

                    {classesAtTime.map((cls, idx) => {
                      const height = `${80 / classesAtTime.length}%`;
                        const top = `${10 + idx * (80 / classesAtTime.length)}%`;

                    return (
                    <TrainingCard
                      key={cls.id}
                      cls={cls}
                      top={top}
                      height={height}
                        onDeleted={(id) => setClassesData(prev => prev.filter(t => t.id !== id))}
                      />
                      );
                      })}
                  </Box>
                );
              })}
            </>
          ))}
        </Box>
      </Box>
    </div>
  );
}
