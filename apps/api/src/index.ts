import express from 'express';
import { ApolloServer } from '@apollo/server';
import cors from 'cors';
import bodyParser from 'body-parser';
import { expressMiddleware } from '@as-integrations/express5';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const resolvers = {
    Query: {
      hello: () => 'Hello world!',
      users: async () => prisma.user.findMany(),
      todos: async () => prisma.todo.findMany({
        orderBy: { createdAt: 'desc' },
      }),
    },
    Mutation: {
      createUser: async (_: any, args: { email: string; name?: string }) => {
        return prisma.user.create({ data: args });
      },
      createTodo: async (_: any, args: { title: string }) => {
        return prisma.todo.create({ data: { title: args.title } });
      },
      toggleTodo: async (_: any, args: { id: string }) => {
        const todo = await prisma.todo.findUnique({ where: { id: args.id } });
        if (!todo) throw new Error('Todo not found');
        return prisma.todo.update({
          where: { id: args.id },
          data: { completed: !todo.completed },
        });
      },
      deleteTodo: async (_: any, args: { id: string }) => {
        await prisma.todo.delete({ where: { id: args.id } });
        return true;
      },
    },
  };
  

const typeDefs = `#graphql
  type User {
    id: ID!
    email: String!
    name: String
    createdAt: String!
  }

  type Todo {
    id: ID!
    title: String!
    completed: Boolean!
    createdAt: String!
    updatedAt: String!
  }

  type Query {
    hello: String
    users: [User!]!
    todos: [Todo!]!
  }

  type Mutation {
    createUser(email: String!, name: String): User!
    createTodo(title: String!): Todo!
    toggleTodo(id: ID!): Todo!
    deleteTodo(id: ID!): Boolean!
  }
`;

async function startServer() {
  const app = express();
  const server = new ApolloServer({ typeDefs, resolvers });
  await server.start();

  app.use("/graphql", cors(), express.json(), expressMiddleware(server));

  const PORT = 4000;
  app.listen(PORT, () => {
    console.log(`🚀 Server ready at http://localhost:${PORT}/graphql`);
  });
}

startServer();
