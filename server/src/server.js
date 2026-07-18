require('dotenv').config();
const express = require('express');
const cors = require('cors');
const authRouter = require('./routes/auth.route')

const app = express()

app.use(cors());
app.use(express.json());



app.use('/auth',authRouter);

app.listen(process.env.PORT,()=>{
    console.log('app is listening')
})