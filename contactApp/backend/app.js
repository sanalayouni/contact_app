const express = require('express')
const mongoose =require('mongoose')
const cors = require('cors')



const app = express()
const port = 3000
app .use(cors()) // Enable CORS for all routes
// Middleware to parse JSON bodies
app.use(express.json())
//route racine

app.get('/', (req, res) => {
  res.send('Hello World!')
})

const  contactRoute=require('./Routes/contactRoutes')
app.use('/contact',contactRoute)
//tache1:ajouter contact:




//tache2:modifier contact:




//tache3:supprimer contact:



//tache4:lister contact:


//connecter le backend avec database:
mongoose.connect("mongodb://localhost:27017/contactdb",
  {
    useNewUrlParser:true,
  }
)
//pour verifier la connection:
const db =mongoose.connection;
db.on('error', console.error.bind(console, 'connection error'))
db.once('open',function(){
  console.log('Database connected successfully')
})

app.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`)
})
