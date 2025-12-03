const router = require('express').Router();
const isAuthenticated = require('../middlewares/Auth')

router.get('/', isAuthenticated, (req, res) => {
    console.log('logged in user', req.user)
    res.status(200)
        .json([
            {
                name: "mobile",
                price: "10000"
            },
            {
                name: "tv",
                price: "20000"
            },
            {
                name: "laptop",
                price: "50000"
            }
        ])
})

module.exports = router