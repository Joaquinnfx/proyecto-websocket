import express from 'express';
import http from 'http';
import { engine } from 'express-handlebars';
import { Server } from 'socket.io';
import path from 'path';
import {viewsRouter, products} from './routes/views.router.js';

const app = express();
const server = http.createServer(app);
const io = new Server(server);

//ruta estática
app.use(express.static(path.join(process.cwd(), 'src', 'public')));

// middlewares para parseo (si los necesitas)
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Handlebars
app.engine('handlebars', engine());
app.set('view engine', 'handlebars');
app.set('views', './src/views');


io.on('connection', (socket) => {
  console.log('Cliente conectado', socket.id);
  socket.emit('updateProducts', products);

  socket.on('newProduct', (product) => {
    products.push(product);
    io.emit('updateProducts', products);
  });

  socket.on('deleteProduct', (title) => {
    const idx = products.findIndex(p => p.title === title);
    if (idx !== -1) {
      products.splice(idx, 1);
      io.emit('updateProducts', products);
    }
  });
});

app.use('/', viewsRouter);

server.listen(3000, () => console.log('Server listening on 3000'));
