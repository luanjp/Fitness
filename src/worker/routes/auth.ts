import { Hono } from 'hono';

const app = new Hono<{ Bindings: Env }>();

// Mock auth routes - in production these would handle real authentication
app.post('/login', async (c) => {
  const { email } = await c.req.json();
  
  // Mock: Always succeed for demo
  return c.json({
    user: {
      id: 1,
      email,
      fullName: email.split('@')[0],
    },
    token: 'mock-token',
  });
});

app.post('/signup', async (c) => {
  const { email, fullName } = await c.req.json();
  
  // Mock: Always succeed for demo
  return c.json({
    user: {
      id: 1,
      email,
      fullName,
    },
    token: 'mock-token',
  });
});

export default app;
