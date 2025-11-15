import { Router } from 'express';
import { createTodo, getTodos, updateTodo, deleteTodo } from '../controllers/todo.controller';
import { checkAuth } from '../middleware/auth.middleware';

const router = Router();





router.use(checkAuth);





router.post('/', createTodo);



router.get('/', getTodos);



router.put('/:todoId', updateTodo);



router.delete('/:todoId', deleteTodo);

export default router;