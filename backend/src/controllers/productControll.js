import products from "../data/products.js";

// getting products ussing GET 
export const getProducts = (req, res) => {
  res.json(products);
};

// adding products using POST
export const addProducts = (req, res) => {
  const { productId, productName, description, stock } = req.body;

  products.push({ productId, productName, description, stock });

  res.json({
    message: "Product Added Successfully",
    products
  });
};

// deleting the product DELETE
export const deleteProducts = (req, res) => {
  const  {id}  = req.params;

  const index = products.findIndex((product) => product.productId == id);

  products.splice(index, 1);

  res.json({
    message: "Product Deleted Successfully",products
  });
};


// updating the product PUT
export const updateProducts = (req, res) => {
  const {id} = req.params;
  const {description} = req.body;

  const product = products.find((product) => product.productId == id);

// 404 error if the product is not found 
  if (!product) {
    return res.status(404).json({ message: "Product Not Found" });
  }

  product.description = description;

  res.json({
    message: "Product Updated Successfully",
    updatedProduct: product
  });
};
