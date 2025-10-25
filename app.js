const express = require("express");
const app = express();
const port = 3000;
const path = require("path");
const { mode, mean, median, checkNum, all } = require("./calcs");

//root path
app.get("/", (req, res) => {
     res.sendFile(path.resolve(__dirname, "index.html"));
});

// mean
app.get("/mean", (req, res) => {
     if (!checkNums(req.query)) {
          res.statusCode = 400;
          res.send("400 bad request: invalid number submitted");
     }
     res.json({ response: { operation: "mean", value: mean(req.query) } });
});

// median
app.get("/median", (req, res) => {
     if (!checkNums(req.query)) {
          res.statusCode = 400;
          res.send("400 bad request: invalid number submitted");
     }
     res.json({ response: { operation: "median", value: median(req.query) } });
});

//mode
app.get("/mode", (req, res) => {
     res.json({ response: { operation: "mode", value: mode(req.query) } });
});

//all
app.get("/all", (req, res) => {
     res.json(all(req.query));
});

app.listen(port, () => {
     console.log(`Example app listening on port ${port}`);
});
