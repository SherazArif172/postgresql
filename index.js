import express from "express";
import categoryRouter from "./routes/categoriesRoute.js";
import productsRouter from "./routes/productsRoute.js";

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hello, World!");
});

app.use("/categories", categoryRouter);
app.use("/products", productsRouter);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
