const express = require("express");
const app = express();
const PORT = 3000;


app.use(express.json());

app.post("/laptops", (req, res) => {
  console.log("Body recibido en POST:", req.body);

  const laptopCreada = {
    id: 100,
    ...req.body,
  };

  res.status(201).json(laptopCreada);
});


app.get("/laptops/:id", (req, res) => {
  const id = Number(req.params.id);

  res.json({
    id,
    marca: "Lenovo",
    procesador: "Intel core i5",
    memoria: "16 GB",
    disco: "1 TB",
  });
});


app.get("/laptops", (req, res) => {
  const laptops = [
    {
      id: 101,
      marca: "Lenovo",
      procesador: "Intel core i5",
      memoria: "16 GB",
      disco: "1 TB",
    },
    {
      id: 102,
      marca: "HP",
      procesador: "AMD Ryzen 5",
      memoria: "16 GB",
      disco: "512 GB SSD",
    },
    {
      id: 103,
      marca: "Dell",
      procesador: "Intel core i7",
      memoria: "32 GB",
      disco: "1 TB SSD",
    },
    {
      id: 104,
      marca: "Asus",
      procesador: "AMD Ryzen 7",
      memoria: "16 GB",
      disco: "512 GB SSD",
    },
    {
      id: 105,
      marca: "Apple",
      procesador: "M3",
      memoria: "16 GB",
      disco: "512 GB SSD",
    },
  ];

  res.json(laptops);
});


app.put("/laptops/:id", (req, res) => {
  console.log("ID recibido en PUT:", req.params.id);
  res.json(req.body);
});

app.delete("/laptops/:id", (req, res) => {
  console.log("ID recibido en DELETE:", req.params.id);
  res.status(200).send();
});

app.listen(PORT, () => {
  console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});