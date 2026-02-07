import express from "express";
import data from "./employees.json" with {type: "json"};

const app = express();

app.use(express.json());

//Iteracción 01, 02, 04, 06
app.get("/api/employees", (req, res) => {
  const { page, user, badges } = req.query;

  if (user) {
    const users = data.filter((u) => u.privileges === "user");
    res.status(200).json(users);
  }

  if (badges){
    const users = data.filter((u) => u.badges.includes(badges));
    res.status(200).json(users);
  }

  const offset = 1;
  let partial;
  if (+page === 1){
    partial = data.slice(0, 2);
  } else if (+page === 2) {
    partial = data.slice(2, 4);
  } else if (+page > 2) {
    partial = data.slice((2 * (+page - offset)), (2 * (+page - offset) + offset));
  } else {
    partial = data;
  }
  res.status(200).json(partial);
});

//Iteracción 03
app.get("/api/employees/oldest", (req, res) => {
  const oldest = data.toSorted((a, b) => +b.age - +a.age);
  res.status(200).json(oldest[0]);
});

//Iteracción 05
app.post("/api/employees", async (req, res) => {
  const user = await req.body;

  if (user.name == undefined || user.age == undefined || user.phone == undefined || user.privileges == undefined || user.favorites == undefined || user.finished == undefined || user.badges == undefined || user.points == undefined) {
    res.status(400).json({code: "bad_request"});
  } else {
    data.push(user);
    res.status(201).json(user);
  }
});

//Iteracción 07
app.get("/api/employees/:name", (req, res) => {
  const { name } = req.params;
  const user = data.filter((u) => u.name === name);
  if (user.length === 0) {
    res.status(404).json({code: "not_found"});
  } else {
    res.status(200).json(user);
  }
});


app.listen(8000, () => {
  console.log("Servidor levantado en puerto 3000");
});