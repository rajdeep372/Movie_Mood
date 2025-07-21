require('dotenv').config();
const express = require('express');
const app = express();
const PORT=process.env.PORT;
const routes=require('./routes/route');

app.get('/', async(req, res) => {
    res.status(200).json("This server is working please proceed");
})


const start=()=>{
try{app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
})
}catch(error){
  console.log(error);
}
}
start();