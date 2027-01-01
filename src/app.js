const express = require('express');
const cors = require('cors');
const app = express();
const cookieParser = require('cookie-parser');



// Middleware
app.use(express.json());
app.use(cors({ origin: "http://localhost:5173", credentials: true }));
app.use(cookieParser());


//Define my routes

app.use(require('./Routes/user.Routes'));
app.use(require('./Routes/user.Routes'));
app.use(require('./Routes/user.Routes'));
app.use(require('./Routes/user.Routes'));
app.use(require('./Routes/newArrivalsBooks.Route'))
app.use(require('./Routes/bestSelling.Routes'))
app.use(require('./Routes/featuredBooks.routes'))


app.get('/', (req,res)=>{
  res.send('Our server is okay running successfully.')
})

module.exports = app;