
import {Product} from "@/types/product";

export default function ProductCard({
    product
}:{product:Product}){
    return(
        <div className="border rounded-xl p-4 shadow">
            <img src={product.image} className="h-48 mx-auto"/>
            <h2 className="font-bold mt-3">{product.title}</h2>
            
            <p className="text-gray-500">{product.category}</p>
            <p className="text-sm text-gray-600 mt-2 line-clamp-3">{product.description}</p>

            <div className="flex items-center gap-2 mt-3 text-sm">
                <span className="text-yellow-500">★ {product.rating.rate}</span>
                <span className="text-gray-500">({product.rating.count}reviews)</span>
            </div>
        </div>
    )
}