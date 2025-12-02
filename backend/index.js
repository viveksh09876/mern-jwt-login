const express = require('express');
const app = express();
const cors = require('cors');
const bodyParser = require('body-parser');
const AuthRouter = require('./routes/AuthRouter');
const ProductsRouter = require('./routes/ProductsRouter')
require('dotenv').config();
require('./models/db');


const port = process.env.PORT || 8080

//Middleware
app.use(cors());
app.use(bodyParser.json());
app.use('/auth', AuthRouter)
app.use('/products', ProductsRouter);


//test
app.get('/ping', (req, res) => {
    res.send("Hello world!")
})


app.listen(port, () => {
    console.log(`Server is runnig at port ${port}`)
});
