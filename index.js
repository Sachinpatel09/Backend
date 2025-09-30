const express = require('express')
const app = express()
const port = 3000

app.get('/', (req, res) => {
  res.send('Hello World!')
})
 app.get('/twitter', (req, res ) => {
    res.send('Sachinkumarcom')
 }) 

 app.get('/login', (req, res) => {
  res.send('<h1>please login at City hospital </h1>')
 })

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
