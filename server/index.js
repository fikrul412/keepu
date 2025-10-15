import express from "express"
import cors from "cors"
import mariadb from "mariadb"
const app = express()
const port = 3000
let keyword = ""

//Maria DB Set Up
const pool = mariadb.createPool({
  host: 'localhost',
  port: 3306,
  user: 'dbeaver',
  password: '123',
})

//MariaDB

//Rooutes
app.use(express.json());
app.use(cors())
app.get('/api', (req, res) => {
  res.status(200).json({})
})

//Search Route
app.post('/api/search', (req, res) => {
    console.log('response received')
    keyword = req.body.search
    console.log(keyword)
    res.send(keyword)
})

//Get Search Route
app.get('/api/get/search', (req, res) => {
  res.send(keyword)
})

//Get Notes Overview
app.get('/api/get/overview-notes',(req, res) =>{
  pool.getConnection()
  .then(conn => {
    console.log('Second Step')
    conn.query("USE porojekto")
      .then(() => {
        console.log('Third Step')
        return conn.query("SELECT ProjectID, ProjectName, Progress, Description FROM OVERVIEW_PROJECT")
      }).then(rows =>{
        console.log(rows)
        res.send(rows)
      }).catch(err => {
          console.log(err); 
          pool.end();
        })
  }).catch(err => {
      console.log(err); 
      pool.end();
      res.send([])
    })

})

//Post New Notes Overview
app.post('/api/post/overview-notes', (req, res) => {
  const newNotes = req.body
  console.log(newNotes)
  pool.getConnection()
   .then(conn => {
    console.log('Connection Success')
    conn.query("USE porojekto;")
     .then(()=>{
      console.log("Building Query")
      conn.query(`INSERT INTO OVERVIEW_PROJECT (ProjectName, Progress, Description) VALUES (${"'" + newNotes.title + "'"}, ${newNotes.progres}, ${"'" + newNotes.description + "'"});`)
       .then(()=>{
        console.log("Successfully Added")
       })
        .catch(err => {
          console.error(err)
        })
     })
   })
  res.send(newNotes)
})

app.listen(port, () => {
  console.log(`API start running on: http://localhost:${port}`)
})

