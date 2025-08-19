const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// 🔌 Conexión a MongoDB local
mongoose.connect("mongodb+srv://ianyosepjaralilloramirez:<iancx1802>@cluster0.ss7ju.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const db = mongoose.connection;
db.on("error", (err) => console.error("❌ Error al conectar a MongoDB:", err));
db.once("open", () => console.log("✅ Conectado a MongoDB en localhost:27017/odontomart"));

// 📄 Modelos
const Ingreso = mongoose.model("Ingreso", {
  nombrePaciente: String,
  concepto: String,
  monto: Number,
  fecha: { type: Date, default: Date.now },
});

const Cita = mongoose.model("Cita", {
  nombre: String,
  apellido: String,
  telefono: String,
  especialidad: String,
  motivo: String,
  fechaInicio: String,
  fechaFin: String,
});

// 📥 Ruta para guardar ingreso
app.post("/api/ingresos", async (req, res) => {
  try {
    const nuevo = new Ingreso(req.body);
    await nuevo.save();
    res.status(201).send("Ingreso guardado");
  } catch {
    res.status(500).send("Error al guardar ingreso");
  }
});

// 📥 Ruta para guardar cita
app.post("/api/citas", async (req, res) => {
  try {
    const nueva = new Cita(req.body);
    await nueva.save();
    res.status(201).send("Cita guardada");
  } catch {
    res.status(500).send("Error al guardar cita");
  }
});

// 📤 Ruta para obtener citas
app.get("/api/citas", async (req, res) => {
  try {
    const citas = await Cita.find();
    res.json(citas);
  } catch {
    res.status(500).send("Error al obtener citas");
  }
});

// ▶️ Iniciar servidor
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`🚀 Servidor iniciado en http://localhost:${PORT}`);
});
