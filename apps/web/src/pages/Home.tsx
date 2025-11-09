import { Container, Typography, List, ListItem } from '@mui/material';
import { useGetUsersQuery } from '../graphql/generated';


export function Home() {
  
const { data, loading, error } = useGetUsersQuery();

  return (
    <Container>
      <Typography variant="h4" gutterBottom>
        Home – Users
      </Typography>

      {loading && <p>Loading...</p>}
      {error && <p>Error: {error.message}</p>}

      <List>
        {data?.users.map((user: any) => (
          <ListItem key={user.id}>
            {user.name ?? 'Unnamed'} — {user.email}
          </ListItem>
        ))}
      </List>
    </Container>
  );
}
