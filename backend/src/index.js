import express from "express";
import recognizeRoute from "./routes/recognize.js";  // <--- Importa la ruta

const app = express();

// Middleware para entender JSON
app.use(express.json());

// Ruta base (solo para comprobar que el servidor está activo)
app.get("/", (req, res) => {
  res.send("Servidor de Captura y Aprende activo");
});

// Conectar la ruta de reconocimiento
app.use("/api/recognize", recognizeRoute);

app.listen(4000, () => {
  console.log("Servidor corriendo en el puerto 4000");
});
