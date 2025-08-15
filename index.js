require('dotenv').config()

const express = require('express')
const app = express()
const port = 4000

app.get('/', (req, res) => {
  res.send('Hello World!')
})
app.get('/linkedin',(req,res)=>{
    res.send("balu9533")
})
app.get('/login',(req,res)=>{
    res.send("<h1>Please login</h1>")
})
app.get('/balu',(req,res)=>{
   res.send("<h3> Welcome to Danane Building</h3>")
})
app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`)
})
