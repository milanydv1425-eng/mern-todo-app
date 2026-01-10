import express from "express";
import Todo from "../models/Todo.js";

const router = express.Router();

router.post("/",async(req,res) => {
    const todo = await Todo.create({
        title : req.body.title,
    });
    res.json(todo)
});

router.get("/",async(req,res) => {
    const todos = await Todo.find();
    res.json(todos);
});

router.put("/:id", async(req,res) =>{
    const updatedTodo = await Todo.findByIdAndUpdate(
        req.params.id,
        req.body,
        {new:true}
    );
    res.json(updatedTodo);
});

router.delete("/:id", async(req,res) => {
    const deletedTodo = await Todo.findByIdAndDelete(req.params.id);
    res.json({message:"Todo Deleted"});
});

export default router;