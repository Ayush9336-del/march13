import express from "express";
import Search_router from "./router/serchBar_router.js";
import studentRouter from "./router/studentRouter.js";

const app = express();

app.use(express.json());

app.use("/api/users", Search_router) ;
app.use("/api/students" , studentRouter) ; 

app.listen(8000, () => {
  console.log("Server started at 8000");
});
