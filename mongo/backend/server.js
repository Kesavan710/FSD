const express    = require("express");
const mongoose   = require("mongoose");
const cors       = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

// Connect to MongoDB
mongoose.connect("mongodb://localhost:27017/shop")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

// Product Schema
const productSchema = new mongoose.Schema({
  name:  { type: String, required: true },
  price: { type: Number, required: true },
});

const Product = mongoose.model("Product", productSchema);

// GET all products
app.get("/products", async (req, res) => {
  const products = await Product.find();
  res.json(products);
});

// POST add product
app.post("/products", async (req, res) => {
  const product = new Product({ name: req.body.name, price: req.body.price });
  await product.save();
  res.status(201).json(product);
});

// PUT update product
app.put("/products/:id", async (req, res) => {
  const product = await Product.findByIdAndUpdate(
    req.params.id,
    { name: req.body.name, price: req.body.price },
    { new: true }
  );
  res.json(product);
});

// DELETE product
app.delete("/products/:id", async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.json({ message: "Product deleted" });
});

app.listen(5000, () => console.log("Server running at http://localhost:5000"));