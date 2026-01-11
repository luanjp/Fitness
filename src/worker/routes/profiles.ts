import { Hono } from 'hono';
import { authMiddleware } from '../middleware/auth';

const app = new Hono<{ Bindings: Env; Variables: { userId: number } }>();

app.use('*', authMiddleware);

// Get user profile
app.get('/', async (c) => {
  const userId = c.get('userId');
  const db = c.env.DB;
  
  const profile = await db
    .prepare('SELECT * FROM user_profiles WHERE user_id = ?')
    .bind(userId)
    .first();
  
  return c.json({ profile });
});

// Update user profile
app.put('/', async (c) => {
  const userId = c.get('userId');
  const db = c.env.DB;
  const data = await c.req.json();
  
  const now = new Date().toISOString();
  
  // Check if profile exists
  const existing = await db
    .prepare('SELECT id FROM user_profiles WHERE user_id = ?')
    .bind(userId)
    .first();
  
  if (existing) {
    // Update
    await db
      .prepare(`
        UPDATE user_profiles 
        SET goal = ?, fitness_level = ?, weekly_frequency = ?, 
            training_location = ?, physical_restrictions = ?, updated_at = ?
        WHERE user_id = ?
      `)
      .bind(
        data.goal,
        data.fitnessLevel,
        data.weeklyFrequency,
        data.trainingLocation,
        data.physicalRestrictions,
        now,
        userId
      )
      .run();
  } else {
    // Insert
    await db
      .prepare(`
        INSERT INTO user_profiles 
        (user_id, goal, fitness_level, weekly_frequency, training_location, physical_restrictions, created_at, updated_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      `)
      .bind(
        userId,
        data.goal,
        data.fitnessLevel,
        data.weeklyFrequency,
        data.trainingLocation,
        data.physicalRestrictions,
        now,
        now
      )
      .run();
  }
  
  return c.json({ success: true });
});

export default app;
