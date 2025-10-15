import express from "express";
import cors from "cors";
import db from "./db.js";
import bcrypt from "bcrypt";

const app = express();
app.use(cors());
app.use(express.json());

// --- ROUTE REGISTER ---
try {
  app.post("/register", async (req, res) => {
    console.log("📥 Request diterima di /register");
  }) ;
} catch (error) {
  
}


/*app.post("/register", async (req, res) => {
  try {
    console.log("📥 Request diterima di /register");

    const { cUsername, cPassword, cFullNama } = req.body;

    if (!cUsername || !cPassword || !cFullNama) {
      return res.status(400).json({ message: "Semua field harus diisi" });
    }

    db.query("SELECT * FROM users WHERE username = ?", [cUsername], async (err, result) => {
      if (err) return res.status(500).json({ message: "Error checking user" });
      if (result.length > 0) return res.status(400).json({ message: "Username sudah terdaftar" });

      const hashedPassword = await bcrypt.hash(cPassword, 10);
      db.query(
        "INSERT INTO users (username, password, fullname) VALUES (?, ?, ?)",
        [cUsername, hashedPassword, cFullNama],
        (err) => {
          if (err) return res.status(500).json({ message: "Gagal menyimpan user" });
          res.json({ message: "Registrasi berhasil!" });
        }
      );
    });
  } catch (error) {
    console.error("❌ Error di server:", error);
    res.status(500).json({ message: "Terjadi kesalahan pada server" });
  }
});*/

// --- LISTEN DI PALING BAWAH ---
app.listen(3000, "0.0.0.0", () => {
  console.log("✅ Server berjalan di http://192.168.1.10:3000");
});
