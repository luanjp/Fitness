import { Context, Next } from 'hono';

export const authMiddleware = async (c: Context, next: Next) => {
  // For now, we'll use a simple mock auth that gets userId from a cookie or header
  // In production, this would validate a JWT or session token
  
  const userId = c.req.header('X-User-Id') || '1'; // Mock: default to user 1
  
  if (!userId) {
    return c.json({ error: 'Unauthorized' }, 401);
  }
  
  c.set('userId', parseInt(userId));
  await next();
};
