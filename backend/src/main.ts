import express from 'express';
import cookieParser from 'cookie-parser';
import bodyParser from 'body-parser';
import http from 'http';
import { Server } from 'socket.io';
import authRoutes from './routes/auth';
import coursesRoutes from './routes/courses';
import assignmentsRoutes from './routes/assignments';
import aiRoutes from './routes/ai';
import miscRoutes from './routes/misc';

const app = express();
app.use(cookieParser());
app.use(bodyParser.json());

app.use('/auth', authRoutes);
app.use('/courses', coursesRoutes);
app.use('/assignments', assignmentsRoutes);
app.use('/ai', aiRoutes);
app.use('/misc', miscRoutes);

const server = http.createServer(app);
const io = new Server(server, { cors: { origin: '*' }});

// simple socket events
io.on('connection', socket => {
  console.log('socket connected', socket.id);
  socket.on('join', ({room}) => { socket.join(room) });
});

app.set('io', io);

const PORT = process.env.PORT || 4000;
server.listen(PORT, ()=> console.log(`Backend listening on ${PORT}`));
