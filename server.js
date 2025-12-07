import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import mysql from "mysql2/promise";

const app = express();
const __dirname = path.dirname(fileURLToPath(import.meta.url));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));


// ---------------------------
// 🟦 CONEXIÓN A MYSQL
// ---------------------------
const db = await mysql.createPool({
  host: "localhost",
  user: "root",
  password: "",
  database: "mooncaps"
});


// ---------------------------
// 🟨 PRODUCTOS
// ---------------------------
const productos = [
  {
    id: 1,
    nombre: "Thirty One - Cristals White",
    precio: 2000,
    img: "/gorra1.png",
    descripcion: "Gorra premium con cristales blancos, edición limitada."
  },
  {
    id: 2,
    nombre: "Thirty One - Cristals Black",
    precio: 2000,
    img: "/gorra2.png",
    descripcion: "Elegante diseño negro con incrustaciones brillantes."
  },
  {
    id: 3,
    nombre: "Dandy Hats - I love NY",
    precio: 3000,
    img: "/gorra3.png",
    descripcion: "Modelo clásico de NY con estilo urbano moderno."
  },
  {
    id: 4,
    nombre: "Dandy Hats - NY",
    precio: 2500,
    img: "/gorra4.png",
    descripcion: "Edición sencilla y minimalista inspirada en Nueva York."
  },
  {
    id: 5,
    nombre: "Barbas Hats - B Star Rose Gold",
    precio: 3600,
    img: "/gorra5.png",
    descripcion: "Diseño exclusivo en rose gold, elegante y moderno."
  },
  {
    id: 6,
    nombre: "Barbas Hats - Chrome Gold Edition",
    precio: 5000,
    img: "/gorra6.png",
    descripcion: "Gorra de lujo con acabado metálico dorado brillante."
  }
];


// ---------------------------
// 🏠 HOME
// ---------------------------
app.get("/", async (req, res) => {
  res.render("index", { productos });
});


// ---------------------------
// 🛒 API CARRITO
// ---------------------------

// Obtener carrito
app.get("/api/carrito", async (req, res) => {
  const [rows] = await db.query("SELECT * FROM carrito");
  res.json(rows);
});

app.post("/api/carrito", async (req, res) => {
  const { producto_id, nombre, precio } = req.body;

  if (!producto_id) {
    return res.status(400).json({ error: "producto_id no enviado" });
  }

  const [producto] = await db.query(
    "SELECT img FROM productos WHERE id = ?",
    [producto_id]
  );

  if (!producto || producto.length === 0) {
    return res.status(404).json({ error: "Producto no encontrado en la base de datos" });
  }

  const img = producto[0].img;

  await db.query(
    "INSERT INTO carrito (producto_id, nombre, precio, img) VALUES (?, ?, ?, ?)",
    [producto_id, nombre, precio, img]
  );

  res.json({ message: "Producto agregado al carrito correctamente" });
});

// Eliminar item
app.delete("/api/carrito/:id", async (req, res) => {
  const { id } = req.params;
  await db.query("DELETE FROM carrito WHERE id = ?", [id]);
  res.json({ message: "Eliminado" });
});


// ---------------------------
// 🚀 INICIO
// ---------------------------
const PORT = 3000;
app.listen(PORT, () => {
  console.log("Servidor en http://localhost:" + PORT);
});
