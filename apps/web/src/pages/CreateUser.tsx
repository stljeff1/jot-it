import { useCreateUserMutation } from '../graphql/generated';
import { useState } from 'react';
import { Container, Typography, TextField, Button, Box } from '@mui/material';

export function CreateUser() {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [createUser, { loading, error, data }] = useCreateUserMutation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await createUser({ variables: { email, name } });
    setEmail('');
    setName('');
  };

  return (
    <Container maxWidth="sm">
      <Typography variant="h4" gutterBottom>
        Create User
      </Typography>
      <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        <TextField
          required
          label="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
        />
        <TextField
          label="Name"
          value={name}
          onChange={e => setName(e.target.value)}
        />
        <Button variant="contained" type="submit" disabled={loading}>
          {loading ? 'Creating...' : 'Create User'}
        </Button>
        {error && <Typography color="error">Error: {error.message}</Typography>}
        {data && <Typography color="primary">User created: {data.createUser.email}</Typography>}
      </Box>
    </Container>
  );
}
