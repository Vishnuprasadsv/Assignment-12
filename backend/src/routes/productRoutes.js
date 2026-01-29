import express from "express";

import {getProducts, addProducts, deleteProducts, updateProducts,} from "../controllers/productControll.js";

const router = express.Router();

// routing get,post,delete and put 
router.get("/getProducts", getProducts);
router.post("/addProducts", addProducts);
router.delete("/deleteProducts/:id", deleteProducts);
router.put("/updateProducts/:id", updateProducts);

export default router;
