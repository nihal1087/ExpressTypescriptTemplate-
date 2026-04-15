import express from 'express'

const app = express()
const PORT = 3000;

// PORT = "Nihal"; //Error as implicitiely the PORT is of type number
app.get('/ping',(req,res)=>{
    res.send('PING');
})

app.listen(PORT,()=>{
    console.log(`Server is running on http://localhost:${PORT}`);
    console.log('Press CTRL + C to stop the server ')
})