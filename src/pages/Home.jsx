import {useEffect, useState} from 'react';
import ProductCard from './ProductCard';
import axios from 'axios';

export default function Home(){

    const[products, setProducts] = useState([]);
    const[error, setError] = useState("");
    const[loading, setLoading] = useState(true);

    useEffect(()=>{
        async function fetchProducts(){
            try{
                const { data } = await axios.get('https://window-shopping-be.onrender.com/api/products');
                setProducts(data);  
            }catch(err){
                setError("failed to load products", err.message);
            }finally{
                setLoading(false);
            }
        }
        fetchProducts();
    }, []);

    if(loading) return <h2>Loading products...</h2>
    if(error) return <h2>{ error }</h2>

    return(
        <div>
            <h1 className="text-2xl font-semibold mb-6 text-gray-800">Products</h1>
            <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6'>
                {products.map((product)=>{
                    return(
                    <ProductCard key={product._id} product={product}/>)
                })}

            </div>
            
        </div>
    )
}
