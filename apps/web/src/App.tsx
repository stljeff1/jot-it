// src/App.tsx
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { Home } from './pages/Home';
import { CreateUser } from './pages/CreateUser';
import { Container, AppBar, Toolbar, Typography, Button } from '@mui/material';
import { ToDoList } from './pages/ToDoList';

function App() {
  return (
    <BrowserRouter>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            Fullstack App
          </Typography>
          <Button color="inherit" component={Link} to="/">Home</Button>
          <Button color="inherit" component={Link} to="/create">Create User</Button>

<Button color="inherit" component={Link} to="/todos">ToDos</Button>

        </Toolbar>
      </AppBar>

      <Container sx={{ mt: 4 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/create" element={<CreateUser />} />
          <Route path="/todos" element={<ToDoList />} />
        </Routes>
      </Container>
    </BrowserRouter>
  );
}

export default App;
