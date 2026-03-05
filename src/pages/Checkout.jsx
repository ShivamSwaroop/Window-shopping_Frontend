import { useDispatch, useSelector } from "react-redux";
import { clearCart } from "../features/cartSlice";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function Checkout(){
    const [address, setAddress] = useState("");
    const [city, setCity] = useState("");
    const [pincode, setPincode] = useState("");

    const { cartItems } = useSelector((state)=> state.cart);
    const { token } = useSelector((state)=> state.auth);

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const totalPrice = cartItems.reduce((acc, item)=> acc + item.price * item.quantity, 0);

    async function handlePlaceOrder(e){
        e.preventDefault();
        try{
            await axios.post(`https://window-shopping-be.onrender.com/api/orders`,
                {
                    orderItems : cartItems.map((item)=>({
                        name : item.name,
                        qty : item.quantity,
                        image : item.image,
                        price : item.price,
                        product : item._id
                    })),
                    shippingAddress : {
                        address,
                        city,
                        pincode
                    },
                    totalPrice,
                },
                {
                    headers : {
                        Authorization : `JWT ${token}`,
                    }
                }
            );
            alert("Order placed successfully!");
            dispatch(clearCart());
            navigate("/");

        }catch(err){
            console.log(err.response.data);
            alert(err.response.data.message);
        }
        }
    return(
        <div className="grid md:grid-cols-2 gap-10">
            <form className="bg-white p-6 shadow rounded space-y-4" onSubmit={handlePlaceOrder}>
                <h2 className="text-2xl font-bold">Shipping Details</h2>
                <input 
                className="w-full border px-4 py-2 rounded"
                type="text" placeholder="Address" value={address} onChange={(e)=> setAddress(e.target.value)} required/>
                <input 
                className="w-full border px-4 py-2 rounded"
                type="text" placeholder="City" value={city} onChange={(e)=> setCity(e.target.value)} required/>
                <input 
                className="w-full border px-4 py-2 rounded"
                type="text" placeholder="Pincode" value={pincode} onChange={(e)=> setPincode(e.target.value)} required/>
                <button 
                className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700 transition"
                type="submit">Place Order</button>
            </form>


            <div className="bg-white p-6 shadow rounded">
                <h2 className="text-2xl font-bold mb-4">Order Summary</h2>
                
                {cartItems.map((item)=>(
                    <div 
                    key = {item._id}
                    className="flex justify-between mb-2"
                    >
                        <span>{item.name}*{item.quantity}</span>
                        <span>{item.price * item.quantity}</span>
                    </div>
                ))}
                <div className="border-t mt-4 pt-4 text-xl font-semibold">
                    <strong>Total :₹ {totalPrice}</strong>
                </div>
            </div>
        </div>
    )
}