import { useParams } from "react-router-dom"
import {useState, useEffect} from 'react'
import { useDispatch} from "react-redux";
import { addToCart }  from "../features/cartSlice";
import axios from "axios";


export default function ProductDetail(){
    const {id} = useParams();
    const[product, setProduct] = useState([])
    const[error, setError] = useState("");
    const[loading, setLoading] = useState(true);
    const dispatch = useDispatch();

    useEffect(()=>{
        async function fetchProduct(){
            try{
                const { data } = await axios.get(`https://window-shopping-be.onrender.com/api/products/${id}`);
                setProduct(data);
            }catch(err){
                setError("Failed to load product", err.message);
            }finally{
                setLoading(false);
            }
        }
        fetchProduct();
    },[id])

    if(loading) return <h2>Loading the product...</h2>
    if(error) return <h2>{ error }</h2>
    if(!product){
        return(<h2 className="text-black-400 text-lg">Product not found</h2>)
    }
    return(
        <div className="bg-white shadow-md rounded-lg p-6 grid md:grid-cols-2 gap-6">
            <img src={product.image}
             alt = {product.name}
             className="w-full h-80 object-cover rounded"/>

             <div>
                <h2 className="text-3xl font-bold text-gray-800">{product.name}</h2>
                <p className="text-gray-600 mt-4">{product.description}</p>
                <p className="text-2xl font-semibold text-blue-600 mt-6">₹ {product.price}</p>
                <button
                 onClick={()=> dispatch(addToCart(product))} 
                 className="mt-6 bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-700 transition">Add to cart</button>
             </div>
        </div>
    )
}