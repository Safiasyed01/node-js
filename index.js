//import events
const EventEmitter = require ('events')
const http = require('http');
const fs = require('fs')

//create an event imstaance
const event = new EventEmitter();

//set up event listeners
//when user login
event.on('login' ,(username)=>{
    console.log(`user${username} just logged in`);
});
//when user logout
event.on('logout', (username)=>{
    console.log(`user ${username} just logged out`)
})
//facwed error
event.on('error' ,(wrongPasword)=>{
    console.log(`oops wrong pasword :${wrongPasword}`)
});

event.on('onceLogin', (username)=>{
    console.log(`once ${logged} logged in`)
})

const server = http.createServer((req,res)=>{
    if(req.url==='/'){
        //serve the HTM file
        fs.readFile('index.html', (error,data)=>{
            res.writeHead(200,{'Content-Type':'text/html'});
            res.end(data);
        });
    }
   else if(req.url==='/login'){

    event.emit('login' , 'safia');
    res.end('login successful');
    }

    else if(req.url==='/logout'){
        event.emit('logout', 'safia');
        res.end('logout successful')
    }

    else if(req.url==='/error'){
        event.emit('error',' wrong Pasword')
        res.end('oops error')
    }
    else{
        res.end('welcome to the login')
    }
    })

    server.listen(3000,() =>{
        console.log('server running at localhost:3000')
    })
// })
// //trigger event
// event.emit('login' ,'safia')
// event.emit('logout', 'safia')
// event.emit('error','safiaaa')
// event.emit('onceLogin', 'safia')