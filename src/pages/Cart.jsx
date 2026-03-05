import {useSelector, useDispatch} from 'react-redux';
import { removeFromCart , updateQuantity} from '../features/cartSlice';
import { Link } from 'react-router-dom';

export default function Cart(){
    const { cartItems } = useSelector((state)=> state.cart)
    const dispatch = useDispatch();

    const totalPrice = cartItems.reduce((acc , item)=> acc +item.price * item.quantity, 0);

    return(
        <div>
            <h1 className="text-2xl font-semibold mb-6">Cart items</h1>
            <div className="space-y-6">
                {cartItems.map((item)=>(
                    <div className="bg-white p-4 shadow rounded flex justify-between items-center" 
                    key={item._id}>
                        <div>
                            <h2 className='font-semibold'>{item.name}</h2>
                            <p>{item.price}rupees</p>
                        </div>
                        <div className='flex items-center gap-4'>
                        <input type="number" value={item.quantity} 
                        onChange={(e)=> dispatch(updateQuantity({id: item._id, quantity: Number(e.target.value)}))}
                        className='border px-2 py-1 w-16'/>
                        <button className='text-red-500' onClick={()=> dispatch(removeFromCart(item._id))}>Remove</button>
                        </div>
                    </div>
               ) )}
               </div>
               <div className="font-bold text-xl mt-8">Total : {totalPrice}
                <div className="mt-6">
                    <Link to="/checkout">
                    <button className="w-full bg-green-600 text-white py-3 rounded hover:bg-green-700 transition">
                        Proceed to checkout</button>
                    </Link>
                </div>
               </div>
            
        </div>
    )
}