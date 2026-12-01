import { useState } from "react";
import { Card, CardContent, Typography, IconButton, Dialog, DialogTitle, DialogContent, DialogActions, Button } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import axios from "axios";

const colorPalette = [
  "#FFE082", // light amber
  "#FFCC80", // light orange
  "#F48FB1", // pink
  "#81D4FA", // light blue
  "#A5D6A7", // light green
  "#CE93D8"  // purple
];

export default function TrainingCard({ cls, top, height, onDeleted }) {
  const [confirmOpen, setConfirmOpen] = useState(false);
  
  const color = colorPalette[cls.id % colorPalette.length];

  const handleDelete = async () => {
    try {
      const token = localStorage.getItem("token");
      await axios.delete(`http://localhost:8000/admin/training/${cls.id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      onDeleted(cls.id);
    } catch (err) {
      console.error("Ошибка удаления:", err);
    }
    setConfirmOpen(false);
  };

  return (
    <>
      <Card
        sx={{
          position: "absolute",
          width: "90%",
          left: "5%",
          top: top,
          height: height,
          backgroundColor: color,
          transition: "0.2s",
          "&:hover": {
            filter: "brightness(0.9)"
          }
        }}
      >
        <IconButton
          size="small"
          onClick={() => setConfirmOpen(true)}
          sx={{
            position: "absolute",
            top: 2,
            right: 2,
            background: "#000",
            color: "#fff",
            padding: "3px",
            "&:hover": { background: "#333" }
          }}
        >
          <CloseIcon fontSize="small" />
        </IconButton>

        <CardContent sx={{ p: 1 }}>
          <Typography variant="body2" fontWeight="bold">
            {cls.type}
          </Typography>
          <Typography variant="caption">{cls.trainer}</Typography>
        </CardContent>
      </Card>

      <Dialog open={confirmOpen} onClose={() => setConfirmOpen(false)}>
        <DialogTitle fontWeight={700}>Удалить тренировку?</DialogTitle>
        <DialogActions>
          <Button
            onClick={() => setConfirmOpen(false)}
            sx={{ background: "#000", color: "#fff",
              "&:hover": { background: "#333" }
            }}
          >
            Отмена
          </Button>
          <Button
            variant="contained"
            onClick={handleDelete}
            sx={{ background: "#f4b000", color: "#000",
              "&:hover": { background: "#d99a00" }
            }}
          >
            Удалить
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
