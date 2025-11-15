import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import apiClient from '../lib/api';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { newTodoSchema, type TNewTodoSchema } from "../lib/validators.ts";



interface ITodo {
  _id: string;
  title: string;
  description?: string;
  isCompleted: boolean;
  createdAt: string;
}

const DashboardPage = () => {
  const queryClient = useQueryClient();

  
  const { data: todos, isLoading } = useQuery<ITodo[]>({
    queryKey: ['todos'], 
    queryFn: async () => {
      
      const response = await apiClient.get('/todos');
      return response.data;
    },
  });

const { register, handleSubmit, reset } = useForm<TNewTodoSchema>({
  resolver: zodResolver(newTodoSchema),
});


  const createTodoMutation = useMutation({
    mutationFn: async (data: TNewTodoSchema) => {
      return apiClient.post('/todos', data);
    },
    onSuccess: () => {
      
      queryClient.invalidateQueries({ queryKey: ['todos'] });
      reset(); 
    },
  });

  const onSubmit = (data: TNewTodoSchema) => {
    createTodoMutation.mutate(data);
  };

  
  const toggleTodoMutation = useMutation({
    mutationFn: async (todo: ITodo) => {
      return apiClient.put(`/todos/${todo._id}`, {
        isCompleted: !todo.isCompleted,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['todos'] });
    },
  });

  
  const deleteTodoMutation = useMutation({
    mutationFn: async (todoId: string) => {
      return apiClient.delete(`/todos/${todoId}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['todos'] });
    },
  });

 return (
    
    <div className="dashboard-container">
      <h2>My Todos</h2>

      {}
      <form onSubmit={handleSubmit(onSubmit)} className="add-todo-form">
        <input
          {...register('title')}
          type="text"
          placeholder="Add a new todo..."
        />
        <button type="submit" disabled={createTodoMutation.isPending}>
          {createTodoMutation.isPending ? 'Adding...' : 'Add Todo'}
        </button>
      </form>

      {}
      {isLoading ? (
        <p>Loading todos...</p>
      ) : (
        <ul className="todo-list">
          {todos?.map((todo) => (
            <li key={todo._id} className="todo-item">
              <input
                type="checkbox"
                checked={todo.isCompleted}
                onChange={() => toggleTodoMutation.mutate(todo)}
              />
              <span
                className={todo.isCompleted ? 'completed' : ''}
              >
                {todo.title}
              </span>
              <button
                onClick={() => deleteTodoMutation.mutate(todo._id)}
                disabled={deleteTodoMutation.isPending}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </div> 
  );
};

export default DashboardPage;