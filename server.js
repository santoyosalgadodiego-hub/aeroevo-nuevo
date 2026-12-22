const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const app = express();
const servidor = http.createServer(app);
const io = new Server(servidor);

app.use(express.static(__dirname));

