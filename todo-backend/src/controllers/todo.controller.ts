import { Request, Response } from 'express';
import { Todo } from '../models/Todo.model';


export const createTodo = async (req: Request, res: Response) => {
  try {
    const { title, description } = req.body;
    const userId = req.userId; 

    if (!title) {
      return res.status(400).json({ message: 'Title is required' });
    }

    const newTodo = new Todo({
      user: userId,
      title,
      description,
    });

    await newTodo.save();
    res.status(201).json(newTodo);

 
  } catch (error) {
    next(error); 
  }
};


export const getTodos = async (req: Request, res: Response) => {
  try {
    const userId = req.userId;
    
    
    
    const todos = await Todo.find({ user: userId }).sort({ createdAt: -1 });

    res.status(200).json(todos);

 
  } catch (error) {
    next(error); 
  }
};


export const updateTodo = async (req: Request, res: Response) => {
  try {
    const { todoId } = req.params; 
    const { title, description, isCompleted } = req.body;
    const userId = req.userId;

    const updatedTodo = await Todo.findOneAndUpdate(
      { _id: todoId, user: userId }, 
      { title, description, isCompleted }, 
      { new: true } 
    );

    if (!updatedTodo) {
      return res.status(404).json({ message: 'Todo not found or user not authorized' });
    }

    res.status(200).json(updatedTodo);

  } catch (error) {
    next(error); 
  }
};


export const deleteTodo = async (req: Request, res: Response) => {
  try {
    const { todoId } = req.params;
    const userId = req.userId;

    const deletedTodo = await Todo.findOneAndDelete({
      _id: todoId,
      user: userId, 
    });

    if (!deletedTodo) {
      return res.status(404).json({ message: 'Todo not found or user not authorized' });
    }

    res.status(200).json({ message: 'Todo deleted successfully' });

  
  } catch (error) {
    next(error); 
  }
};