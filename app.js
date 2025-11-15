import express from 'express';
import session from 'express-session'
import { connectDB } from './utils/db.js';
import router from './route/AdminRoute.js';
import MongoStore from 'connect-mongo';
import UserRouter from './route/userRoute.js';
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));


await connectDB()

app.use(session({
  secret: 'mysecret',
  resave: false,
  saveUninitialized: false,
  store: MongoStore.create({
      mongoUrl: "mongodb://localhost:27017/Ebackend",
      collectionName:'sessions'
  }),
  cookie: { 
      maxAge: 1000 * 60 * 60
  }
}));


app.use('/', router)
app.use('/',UserRouter)
app.get('/', (req, res) => res.send('<h1>E-commerce Backend Running</h1>'));

const port = 3000;
app.listen(port,() => {
  console.log("server running on",port);  
})