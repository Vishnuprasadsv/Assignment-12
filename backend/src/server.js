import express from 'express';
import productRoutes from './routes/productRoutes.js';
const PORT = 4000;
const app = express();

app.use(express.json());

app.get('/', (req,res)=>{
    res.send("This is an product details assignment")
})

app.use('/', productRoutes)

// port listening 
app.listen (PORT, ()=>{
    console.log(`server is running at http://localhost:${PORT}`);
});