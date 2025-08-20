const express = require("express")
var cors = require('cors')
const bodyParser = require('body-parser')


const app = express()
app.use(cors())
app.use(bodyParser.json())

const transactions = []

app.get("/transactions", (req, res) => {
    res.send(200).json(transactions)

})
app.post("/transactions", (req, res) => {
    console.log("req.body", req.body)
    if (!req.body.amount  || !req.body.description.trim()) {
        res.send(400)    
        return
    }

    transactions.push({
        amount:req.body.amount, 
        description: req.body.description
    })
    res.send(201)
})

app.listen(3000, () => {
  console.log(`Example app works`)
})