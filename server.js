// PROJECT BREAK minimal matchmaking relay server
// Run: npm install && npm start
// This is a prototype relay; production PvP needs authoritative hit validation,
// rate limiting, reconnect handling, and deployment on a persistent Node host.
const WebSocket = require('ws');
const wss = new WebSocket.Server({ port: process.env.PORT || 8080 });
const waiting = [];
let nextRoom = 1;
function send(ws, obj){ if(ws.readyState===WebSocket.OPEN) ws.send(JSON.stringify(obj)); }
wss.on('connection', ws => {
  ws.id = Math.random().toString(36).slice(2);
  send(ws,{type:'connected',id:ws.id});
  const opponent = waiting.shift();
  if(opponent && opponent.readyState===WebSocket.OPEN){
    const room='room-'+nextRoom++;
    ws.room=room;opponent.room=room;
    send(ws,{type:'match',role:2,room});
    send(opponent,{type:'match',role:1,room});
  } else waiting.push(ws);
  ws.on('message', raw => {
    let msg; try{msg=JSON.parse(raw)}catch{return}
    if(!ws.room)return;
    for(const client of wss.clients){
      if(client!==ws && client.room===ws.room) send(client,{type:'peer',from:ws.id,data:msg});
    }
  });
  ws.on('close',()=>{
    const i=waiting.indexOf(ws);if(i>=0)waiting.splice(i,1);
    for(const client of wss.clients)if(client!==ws&&client.room===ws.room){send(client,{type:'opponent_left'});client.room=null;}
  });
});
console.log('PROJECT BREAK relay listening on',process.env.PORT||8080);
