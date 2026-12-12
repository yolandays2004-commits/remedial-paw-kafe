
import "reflect-metadata";
import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

let menu = [
  { id: 1, nama: "Kopi Susu", harga: 18000 },
  { id: 2, nama: "Cappuccino", harga: 22000 },
  { id: 3, nama: "Roti Bakar", harga: 15000 }
];

app.get("/", (_req, res) => {
  res.json({
    message: "API Kafe berhasil dijalankan",
    status: "OK"
  });
});

// READ
app.get("/api/menu", (_req, res) => {
  res.json(menu);
});

// CREATE
app.post("/api/menu", (req, res) => {
  const { nama, harga } = req.body;

  if (!nama || !harga || Number(harga) <= 0) {
    return res.status(400).json({ message: "Nama dan harga wajib diisi" });
  }

  const dataBaru = {
    id: Date.now(),
    nama: String(nama),
    harga: Number(harga)
  };

  menu.push(dataBaru);
  res.status(201).json({
    message: "Menu berhasil ditambahkan",
    data: dataBaru
  });
});

// UPDATE
app.put("/api/menu/:id", (req, res) => {
  const id = Number(req.params.id);
  const item = menu.find(m => m.id === id);

  if (!item) {
    return res.status(404).json({ message: "Menu tidak ditemukan" });
  }

  item.nama = req.body.nama ?? item.nama;
  item.harga = Number(req.body.harga ?? item.harga);

  res.json({ message: "Menu berhasil diperbarui", data: item });
});

// DELETE
app.delete("/api/menu/:id", (req, res) => {
  const id = Number(req.params.id);
  const jumlahAwal = menu.length;

  menu = menu.filter(m => m.id !== id);

  if (menu.length === jumlahAwal) {
    return res.status(404).json({ message: "Menu tidak ditemukan" });
  }

  res.json({ message: "Menu berhasil dihapus" });
});

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  console.log(`Server API berjalan di http://localhost:${PORT}`);
});
