import express from "express";
import multer from "multer";

const router = express.Router();

// Configuración básica de Multer
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/"); // Carpeta donde se guardan las imágenes temporalmente
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + "-" + file.originalname);
  },
});

const upload = multer({ storage });

// Ruta POST que recibe una imagen
router.post("/", upload.single("image"), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: "No se recibió ninguna imagen" });
  }

  const ficha = {
    titulo: "Hoja de Guayabo",
    descripcion:
      "Esta hoja pertenece al guayabo. Ayuda a la planta a fabricar su alimento mediante la fotosíntesis.",
    curiosidad: "Algunas hojas cambian de color cuando hay menos sol.",
    pregunta: "¿Por qué crees que las hojas necesitan la luz del sol?",
    archivo: req.file.filename, // Nombre del archivo subido
  };

  res.json(ficha);
});

export default router;
