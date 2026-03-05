import {useState} from 'react';
import {useDispatch} from 'react-redux';
import {loginSuccess} from '../features/authSlice';
import { useNavigate } from 'react-router-dom';
import axios from "axios";
import { Link } from 'react-router-dom';
 
export default function Register(){
    const[name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const dispatch = useDispatch();
    const navigate = useNavigate();

    async function handleSubmit(e){
        e.preventDefault()
        try{
            const { data } = await axios.post(`https://window-shopping-be.onrender.com/api/auth/register`, {name, email, password});
            dispatch(loginSuccess(data));
            navigate("/");
        }catch(err){
            alert(err.response.data.message);
        }
    };
    return(
        <div className='max-w-md mx-auto bg-white p-6 shadow rounded'>
            <h2 className='text-2xl font-bold mb-6'>Register</h2>
            <form className='space-y-4' onSubmit={handleSubmit}>
                <input 
                className='w-full border px-4 py-2 rounded'
                type='text' placeholder='Name' value={name} onChange={(e)=> setName(e.target.value)} required/>
                <input 
                className='w-full border px-4 py-2 rounded'
                type='email' placeholder='Email' value={email} onChange={(e)=> setEmail(e.target.value)} required/>
                <input 
                className='w-full border px-4 py-2 rounded'
                type='password' placeholder='Password' value={password} onChange={(e)=> setPassword(e.target.value)} required/>
                <button 
                className='w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition'
                type='submit'>Register</button>
            </form>
            <p className="text-sm text-gray-600 mt-4 text-center">Already have an account?{" "}
                <Link to="/login" className="text-green-600 hover:underline">
                Login</Link>
            </p>
        </div>
    )
}
