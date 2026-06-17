console.log("Api loaded******");

import {Product} from '@/types/product';

export async function getProducts():Promise<Product[]>{
    const res =  await fetch("https://fakestoreapi.com/products",{cache:"no-store"});

    return res.json();
}

