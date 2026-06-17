"use client";

import {useState,useEffect} from "react";
import ProductCard from "@/components/ProductCard";
import {Product} from "@/types/product";

const ITEMS_PER_PAGE = 8;


export default function ProductList({products}:{products:Product[]}){
    const [search,setSearch] = useState("");
    const [category,setCategory] = useState("");
    const [page,setPage]= useState(1);
    const categories=[
        "All",...new Set(products.map(p=>p.category))
    ];

    const filterProducts = products.filter((product)=>{
       return(
        product.title.toLowerCase().includes(search.toLowerCase()) && (category==="All" || category==="" || product.category===category)
       )});

       const totalPages=Math.ceil(filterProducts.length/ITEMS_PER_PAGE);
       const startIndex=(page-1)*ITEMS_PER_PAGE;
       const endIndex= startIndex+ITEMS_PER_PAGE;
       const paginatedProducts=filterProducts.slice(startIndex,endIndex);

       const handleSearchChange=(value:string)=>{
        setSearch(value);
        setPage(1);
       }

       const handleCategoryChange=(value:string)=>{
        setCategory(value)
        setPage(1);
       }

       const goToPage=(pageNumber:number)=>{
        if(pageNumber >=1 && pageNumber <=totalPages){
            setPage(pageNumber);
        }
       }

       useEffect(()=>{
        fetch("https://fakestoreapi.com/products/categories").then((res)=>res.json()).then((data)=>{
          console.log(data);
        });
       },[]);

        return(
           <div>


            <div className="flex gap-4 mb-5">
            <input className="border p-3 w-full mb-5 rounded"     placeholder="Search products" value={search} onChange={(e)=>setSearch(e.target.value)}/>
            
            <select className="border p-3 mb-5 rounded" onChange={(e)=>setCategory(e.target.value)}>

            {
                categories.map((cat)=>(<option key={cat}>{cat}</option>))
            }
            </select>
            </div>

            <div className="grid grid-cols-1  md:grid-cols-3 gap-5">
                {
                    paginatedProducts.map(product=>(<ProductCard key={product.id} product={product}/>))
                }
            </div>

            {
                filterProducts.length === 0 && (
                   <p className="text-center text-gray-500 mt-6">No products found</p>
                )
            }

            {totalPages > 1 &&(
                <div className="flex items-center justify-center gap-3 mt-8">
                         <button
                        className="border px-4 py-2 rounded disabled:opacity-50"
                        onClick={() => goToPage(page - 1)}
                        disabled={page === 1}
                    >
                        Previous
                    </button>
                    <span className="text-sm text-gray-600">
                        Page {page} of {totalPages}
                    </span>
                    <button
                        className="border px-4 py-2 rounded disabled:opacity-50"
                        onClick={() => goToPage(page + 1)}
                        disabled={page === totalPages}
                    >
                        Next
                    </button>
                </div>

            )}
                   
           </div>    
        )
    
}