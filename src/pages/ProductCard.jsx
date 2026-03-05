import {Link} from 'react-router-dom';

export default function ProductCard({product}){
    return(
        <div className="bg-blue-200 rounded-lg shadow-md overflow-hidden hover:shadow-lg transition">
            <img src={product.image}
             alt = {product.name}
             className="h-48 w-full object-cover"/>

             <div className='p-4'>
                <h2 className='text-lg font-semibold text-gray-800'>{product.name}</h2>
                <p className='text-gray-600 mt-2'> ₹ {product.price}</p>
                <Link to={`/product/${product._id}`}
                className='inline-block mt-4 text-blue-600 font-medium hover:underline'>View details</Link>
             </div>
        </div>
    )
}