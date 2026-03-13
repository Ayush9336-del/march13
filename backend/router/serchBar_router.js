import { Router } from "express";
import pool from "../db.js";

const router = Router();

router
  .get("/", async (req, res) => {
    const data = await pool.query(`select * from users`);
    const rows = data.rows;

    return res.json(rows);
  })
  .post("/add", async (req, res) => {
    const { username, password, first_name, last_name } = req.body;
    try {
      await pool.query(
        `insert into users (username, password, first_name, last_name) values ($1, $2, $3, $4 ) `,
        [username, password, first_name, last_name],
      );
      res.json({ message: "user added successfully" });
    } catch (e) {
      console.log(e);
      res.status(500).json(e);
    }
  })
  .get("/search", async (req, res) => {
    const { q } = req.query;

    const result = await pool.query(
      "SELECT username, first_name, last_name FROM users WHERE username ILIKE $1 LIMIT 10",
      [`${q}%`],
    );

    res.json(result.rows);
  })

 
export default router;
