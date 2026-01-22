const express = require('express')
const app = express() //creating server instance
app.get('/',(req,res)=>{
    res.send('hello from server')
})

app.get('/about',(req,res)=>{
    res.send('hello from about page')
})

app.get('/home',(req,res)=>{
    res.send('hello from home page')
})
app.listen(3000) //starting the server