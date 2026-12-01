import { useEffect, useState } from "react";
import {
  Container,
  Grid,
  Card,
  CardContent,
  Typography,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Chip,
  Button,
  Box
} from "@mui/material";
import CheckIcon from "@mui/icons-material/Check";
import Header from "../components/Header";
import RegisterModal from "../pages/RegisterModal";
import SubscriptionsBackground from "../images/subscriptionsBackground.jpg";

export default function SubscriptionsPage() {
  const [subscriptions, setSubscriptions] = useState([]);
  const [expanded, setExpanded] = useState(false);
  const [selectedSub, setSelectedSub] = useState(null);

  useEffect(() => {
    fetch("http://localhost:8000/subscriptions")
      .then((res) => res.json())
      .then((data) => {
        console.log("Полученные подписки:", data);
        setSubscriptions(data);
      })
      .catch((err) => console.error("Ошибка загрузки:", err));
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
          backgroundImage: `url(${SubscriptionsBackground})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <Container sx={{ py: 8 }}>
          <Grid container spacing={2}>
            {subscriptions.map((sub) => (
              <Grid item xs={12} sm={6} md={4} key={sub.type_id}>
                <Card
                  sx={{
                    border: sub.type_id === 2 ? "3px solid #f4b000" : "2px solid #333",
                    borderRadius: "16px",
                    position: "relative",
                    transition: "transform 0.3s, box-shadow 0.3s",
                    backgroundColor: "rgba(255,255,255,0.95)",
                    display: "flex",
                    flexDirection: "column",
                    height: "100%",
                    "&:hover": {
                      transform: "translateY(-20px)",
                      boxShadow: "0 12px 24px rgba(0,0,0,0.3)",
                    },
                  }}
                >
                  {sub.type_id === 2 && (
                    <Chip
                      label="Самый лучший"
                      sx={{
                        position: "absolute",
                        top: 16,
                        right: 16,
                        fontWeight: "bold",
                        backgroundColor: "#f4b000",
                        color: "#000",
                      }}
                    />
                  )}

                  <CardContent sx={{ flexGrow: 1, paddingBottom: 0 }}>
                    <Typography
                      variant="h5"
                      component="div"
                      sx={{ fontWeight: "bold", mb: 1, color: "#333" }}
                    >
                      {sub.name}
                    </Typography>

                    <Typography
                      variant="h3"
                      component="div"
                      sx={{ fontWeight: "bold", mb: 2, color: "#f4b000" }}
                    >
                      {sub.price}₽
                    </Typography>

                    <Typography
                      variant="body1"
                      color="text.secondary"
                      sx={{ mb: 3 }}
                    >
                      {sub.description || "Годовой Абонемент"}
                    </Typography>

                    <List dense sx={{ flexGrow: 1 }}>
                      {(expanded ? sub.services : sub.services.slice(0, 10)).map((srv) => (
                        <ListItem key={srv.service_id} sx={{ py: 0 }}>
                          <ListItemIcon>
                            <CheckIcon sx={{ color: "#f4b000" }} />
                          </ListItemIcon>
                          <ListItemText primary={srv.name} />
                        </ListItem>
                      ))}

                      {sub.services.length > 10 && (
                        <Button
                          size="small"
                          onClick={() => setExpanded((prev) => !prev)}
                          sx={{ mt: 1, textTransform: "none" }}
                        >
                          {expanded
                            ? "Скрыть"
                            : `Показать ещё (${sub.services.length - 10})`}
                        </Button>
                      )}
                    </List>
                  </CardContent>

                  <Box sx={{ p: 2, pt: 0, mt: "auto" }}>
                    <Button
                      variant="contained"
                      fullWidth
                      sx={{
                        fontWeight: "bold",
                        backgroundColor: "#f4b000",
                        color: "#000",
                        "&:hover": { backgroundColor: "#e6a600" },
                      }}
                      onClick={() => setSelectedSub(sub)}
                    >
                      Подробнее
                    </Button>
                  </Box>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>

        <RegisterModal 
                      open={Boolean(selectedSub)}
                      onClose={() => setSelectedSub(null)}
                      subscriptionType={selectedSub?.type_id}
                      />
      </Box>
    </div>
  );
}
