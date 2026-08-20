const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

// Disponibiliza os arquivos da pasta 'public' para o navegador
app.use(express.static('public'));

// Quando um usuário se conectar ao chat
io.on('connection', (socket) => {
    console.log(`Usuário conectado: ${socket.id}`);

    // Ouve quando alguém envia uma mensagem
    socket.on('chat message', (data) => {
        // Envia a mensagem para *todos* os usuários conectados (incluindo quem enviou)
        io.emit('chat message', data);
    });

    // Quando o usuário se desconecta
    socket.on('disconnect', () => {
        console.log(`Usuário desconectado: ${socket.id}`);
    });
});

const PORT = 3000;
server.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});