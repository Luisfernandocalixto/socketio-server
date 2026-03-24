const express = require('express');
const path = require('node:path');
const app = express();
const socketIO = require('socket.io');

// settings
app.set('port', process.env.PORT || 3000);


// static files 
app.use(express.static(path.join(__dirname, 'public')));

// start the server 
const server = app.listen(app.get('port'), () => {
    console.log('Server on port http://localhost:' + app.get('port'));

});

// webSockets
const io = socketIO(server);
io.on('connection', (socket) => {
    console.log('new connection', socket.id);

    socket.on('chat:message', (data) => {
        socket.emit('chat:message', data)

    });

    socket.on('chat:typing', (data) => {
        socket.broadcast.emit('chat:typing', data)

    });


});

