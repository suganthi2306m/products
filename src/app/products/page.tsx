import {getProducts} from '@/lib/api';
import ProductList from '../../components/ProductList';

export default async function ProductsPage(){

    const products = await getProducts();

    return(
        <div className="container mx-auto p-6">
            <h1 className="text-3xl font-bold mb-6 text-center">Product</h1>
            <ProductList products={products}/>
        </div>
    )

}