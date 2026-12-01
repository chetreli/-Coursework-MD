import { useState, useEffect } from "react";
import { Container, Grid, Typography, Button, Box } from "@mui/material";
import Header from "../components/Header";
import gymHall1 from "../images/gymHall1.jpg";
import gymHall2 from "../images/gymHall2.jpg";
import gymHall3 from "../images/gymHall3.jpg";
import pool1 from "../images/pool1.jpg";
import pool2 from "../images/pool2.jpg";
import pool3 from "../images/pool3.jpg";
import yoga1 from "../images/yoga1.webp";
import yoga2 from "../images/yoga2.jpg";
import yoga3 from "../images/yoga3.webp";

const hallImages = {
  workout: {
    main: gymHall1,
    side1: gymHall2,
    side2: gymHall3,
  },
  yoga: {
    main: yoga1,
    side1: yoga2,
    side2: yoga3,
  },
  pool: {
    main: pool1,
    side1: pool2,
    side2: pool3,
  },
};

export default function HallsPage() {
  const [currentHall, setCurrentHall] = useState(0);
  const [halls, setHalls] = useState([]);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/halls")
      .then((res) => res.json())
      .then((data) => {
        const formatted = data.map((hall) => ({
          id: hall.hall_id,
          title: hall.name,
          description: `Вместимость: ${hall.capacity} человек`,
          type: hall.type,
          images: hallImages[hall.type] || hallImages.workout,
        }));
        setHalls(formatted);
      })
      .catch((err) => console.error(err));
  }, []);

  if (!halls.length) return null;
  
  return (
    <div className="page-container">
      <Header />

      <Container maxWidth={false} sx={{ py: 5, maxWidth: "1500px",mx: "auto" }}>
        <Grid container spacing={3}>

          <Grid item xs={12} md={8}>
            <Box
              component="img"
              src={halls[currentHall].images.main}
              alt={halls[currentHall].title}
              sx={{
                width: "100%",
                height: "600px",
                objectFit: "cover",
                borderRadius: 2,
              }}
            />
          </Grid>

          <Grid
            item
            xs={12}
            md={4}
            container
            spacing={2}
            direction="column"
          >
            <Grid item>
              <Box
                component="img"
                src={halls[currentHall].images.side1}
                alt="side 1"
                sx={{
                  width: "100%",
                  height: "290px",
                  objectFit: "cover",
                  borderRadius: 2,
                }}
              />
            </Grid>

            <Grid item>
              <Box
                component="img"
                src={halls[currentHall].images.side2}
                alt="side 2"
                sx={{
                  width: "100%",
                  height: "290px",
                  objectFit: "cover",
                  borderRadius: 2,
                }}
              />
            </Grid>
          </Grid>
        </Grid>

        
        <Typography variant="h6" sx={{ mt: 3 }}>
          {halls[currentHall].title}
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
          {halls[currentHall].description}
        </Typography>

        
        <Box sx={{ display: "flex", justifyContent: "center", gap: 2 }}>
          {halls.map((hall, index) => (
            <Button
              key={hall.id}
              variant={currentHall === index ? "contained" : "outlined"}
              sx={{
                backgroundColor:
                  currentHall === index ? "#f4b000" : "transparent",
                color: currentHall === index ? "#fff" : "#f4b000",
                borderColor: "#f4b000",
                "&:hover": {
                  backgroundColor:
                    currentHall === index
                      ? "#e5a800"
                      : "rgba(244,176,0,0.1)",
                },
                fontWeight: "bold",
              }}
              onClick={() => setCurrentHall(index)}
            >
              {hall.title}
            </Button>
          ))}
        </Box>
      </Container>
    </div>
  );
}
