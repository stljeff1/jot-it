import {
    useGetTodosQuery,
    useCreateTodoMutation,
    useToggleTodoMutation,
    useDeleteTodoMutation,
  } from '../graphql/generated';
  import {
    Container,
    Typography,
    TextField,
    Button,
    List,
    ListItem,
    Checkbox,
    IconButton,
    Box,
  } from '@mui/material';
  import DeleteIcon from '@mui/icons-material/Delete';
  import { useState } from 'react';
  
  export function ToDoList() {
    const { data, loading, error, refetch } = useGetTodosQuery();
    const [createTodo] = useCreateTodoMutation();
    const [toggleTodo] = useToggleTodoMutation();
    const [deleteTodo] = useDeleteTodoMutation();
  
    const [title, setTitle] = useState('');
  
    const handleCreate = async (e: React.FormEvent) => {
      e.preventDefault();
      if (!title.trim()) return;
      await createTodo({ variables: { title } });
      setTitle('');
      refetch();
    };
  
    const handleToggle = async (id: string) => {
      await toggleTodo({ variables: { id } });
      refetch();
    };
  
    const handleDelete = async (id: string) => {
      await deleteTodo({ variables: { id } });
      refetch();
    };
  
    return (
      <Container maxWidth="sm">
        <Typography variant="h4" gutterBottom>
          ToDo List
        </Typography>
  
        <Box component="form" onSubmit={handleCreate} sx={{ display: 'flex', gap: 1, mb: 3 }}>
          <TextField
            fullWidth
            label="New task"
            value={title}
            onChange={e => setTitle(e.target.value)}
          />
          <Button variant="contained" type="submit">
            Add
          </Button>
        </Box>
  
        {loading && <p>Loading...</p>}
        {error && <p>Error: {error.message}</p>}
  
        <List>
          {data?.todos.map(todo => (
            <ListItem
              key={todo.id}
              secondaryAction={
                <IconButton edge="end" onClick={() => handleDelete(todo.id)}>
                  <DeleteIcon />
                </IconButton>
              }
            >
              <Checkbox
                checked={todo.completed}
                onChange={() => handleToggle(todo.id)}
              />
              <Typography
                sx={{
                  textDecoration: todo.completed ? 'line-through' : 'none',
                }}
              >
                {todo.title}
              </Typography>
            </ListItem>
          ))}
        </List>
      </Container>
    );
  }
  