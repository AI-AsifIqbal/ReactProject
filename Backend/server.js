const mysql = require("mysql")
const express = require("express")
const app = express()
const cors = require("cors")
app.use(cors())
app.use(express.json());

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "customer"
});

app.get("/",(req,res) => {
    const sql = "select * from customer"
    db.query(sql,(err,data) => {
        if(err)
            return res.json("ERROR")
        return res.json(data)
    })
})

app.post("/customer", (req, res) => {
  console.log("Received data from frontend:", req.body);
  const sql = "INSERT INTO customer (`cust_id`,`cust_name`,`cust_address`,`cust_amount`) VALUES (?)";
  const values = [
    req.body.cust_id,
    req.body.cust_name,
    req.body.cust_address,
    req.body.cust_amount
  ];

  db.query(sql, [values], (err, result) => {
    if (err) return res.json(err);
    return res.json(result);
  });
});

app.listen(8081,() => {
    console.log("Listening...");
})
