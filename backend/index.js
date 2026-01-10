import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import Todo from "./models/Todo.js"
import todoRoutes from "./routes/todoRoutes.js"


const app = express();
dotenv.config();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URL)
.then(() => console.log("MOGODB connected"))
.catch((err) => console.log(err));

app.get("/",(req,res) => {
    res.send("API running and MOGODB connected");
});

app.use("/api/todos", todoRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT,() => {console.log(`Server is running on port ${PORT}`);
});


