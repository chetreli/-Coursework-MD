import { useEffect, useState } from "react";
import {
  Container,
  Grid,
  Card,
  Typography,
  Button,
  Avatar,
  Box
} from "@mui/material";

import Header from "../components/Header";

import aerobicTrainer from "../images/aerobicTrainer.webp";
import mainTrainer from "../images/mainTrainer.jpg";
import yogaTrainer from "../images/yogatrainer.jpg";
import latin from "../images/latin.avif";
import blonde from "../images/blonde.jpg";
import niger from "../images/niger.jpg";


const trainerImages = {
  2: latin,
  3: blonde,
  4: niger,
};

export default function EmployeesPage() {
  const [trainers, setTrainers] = useState([]);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/staff/trainers")
      .then((res) => res.json())
      .then((data) => {
        const formatted = data.map((tr) => ({
          id: tr.staff_id,
          name: tr.full_name,
          role: tr.specialization,
          image: trainerImages[tr.staff_id] || mainTrainer, 
        }));
        setTrainers(formatted);
      })
      .catch((err) => console.error(err));
  }, []);

  return (
    <div>
      <Header />

      <Box
        sx={{
          position: "relative",
          width: "100%",
          minHeight: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "flex-start",
          pt: 8,
        }}
      >
        <Container sx={{ py: 5 }}>
          <Typography variant="h4" sx={{ fontWeight: "bold", mb: 4 }}>
            Наш персонал
          </Typography>

          <Grid container spacing={3} justifyContent="center">
            {trainers.map((tr) => (
              <Grid item key={tr.id = tr.staff_id}>
                <Card
                  sx={{
                    width: 350,
                    height: 500,
                    borderRadius: "16px",
                    backgroundColor: "rgba(255,255,255,0.95)",
                    display: "flex",
                    flexDirection: "column",
                    overflow: "hidden",
                    transition: "transform 0.3s, box-shadow 0.3s",
                    "&:hover": {
                      transform: "translateY(-10px)",
                      boxShadow: "0 12px 24px rgba(0,0,0,0.3)",
                    },
                  }}
                >
                  <Avatar
                    src={tr.image}
                    variant="rounded"
                    sx={{
                      width: "100%",
                      flexBasis: "70%",
                      height: "auto",
                      borderTopLeftRadius: "16px",
                      borderTopRightRadius: "16px",
                    }}
                  />

                  <Box
                    sx={{
                      flexBasis: "5%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      textAlign: "center",
                      px: 1,
                    }}
                  >
                    <Typography variant="subtitle1" sx={{ fontWeight: "bold" }}>
                      {tr.role}
                    </Typography>
                  </Box>

                  <Box
                    sx={{
                        flexBasis: "10%",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        px: 1,
                         }}
                        >
                        <Typography variant="h6">
                        {tr.name}
                        </Typography>
                      </Box>

                  <Box
                    sx={{
                      flexBasis: "25%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      px: 2,
                    }}
                  >
                    <Button
                      variant="contained"
                      fullWidth
                      sx={{
                        fontWeight: "bold",
                        backgroundColor: "#f4b000",
                        color: "#000",
                        "&:hover": { backgroundColor: "#e6a600" },
                      }}
                    >
                      Подробнее
                    </Button>
                  </Box>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>
    </div>
  );
}
