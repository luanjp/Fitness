import { Hono } from "hono";
import auth from './routes/auth';
import profiles from './routes/profiles';
import subscriptions from '../backend/api/subscriptions';

const app = new Hono<{ Bindings: Env }>();

// API routes
app.route('/api/auth', auth);
app.route('/api/profiles', profiles);
app.route('/api/subscriptions', subscriptions);

export default app;
