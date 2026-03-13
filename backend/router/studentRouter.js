import { Router } from "express";
import pool from "../db.js";

const router = Router (); 

router
.get("/", async (req, res) => {

  const { branch } = req.query;
    let result ;
  if ( ! branch) {
     result = await pool.query("SELECT * FROM students");
  }
  else {
    result = await pool.query(`SELECT * FROM students WHERE branch = $1` , [branch]);
  }
 
    
    res.json(result.rows);

  }  

)
.delete("/students/:id", async (req, res) => {

  const { id } = req.params;

  try {

    await pool.query(
      "DELETE FROM students WHERE id = $1",
      [id]
    );

    res.json({ message: "Student deleted" });

  } catch (err) {
    res.status(500).json(err.message);
  }

});


export default router ; 