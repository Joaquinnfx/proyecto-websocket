import express from "express";

const viewsRouter = express.Router();

//Productos
const products = [
  { title: "Producto 1", price: 100 },
  { title: "Producto 2", price: 200 },
];

viewsRouter.get('/', (req,res)=>{
    res.render('home', {products});
});

viewsRouter.get('/products', (req,res)=>{
    res.render('realTimeProducts',{products});
});

export {viewsRouter, products};

