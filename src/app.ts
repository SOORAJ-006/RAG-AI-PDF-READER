import express from 'express';
import uploadRoutes from './routes/upload.routes.js'
import chatRoutes from './routes/chat.routes.js'
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/', uploadRoutes)
app.use('/', chatRoutes)

export default app;