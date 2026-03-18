async function getRoom(){

const res = await fetch(
"http://localhost:8000/api/room"
);
const room = await res.json();

console.log(room);

}

getRoom();