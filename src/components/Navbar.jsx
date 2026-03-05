import { Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../features/authSlice";
import logo from "../assets/logo.png";


export default function Navbar(){
    const { user } = useSelector((state)=> state.auth);
    const dispatch = useDispatch();
    const navigate = useNavigate();


    function handleLogout(){
        dispatch(logout());
        navigate("/");
    }


    return(
        <nav className="bg-blue-300 shadow-md">
            <div className="container mx-auto px-4 py-2 flex items-center justify-between">
                <Link to="/" className="flex items-centre gap-3">
                <img src={logo} alt="Window-Shopping Logo"
                className="h-10 w-auto transiton-transform duration-300 group-hover:scale-110 rounded"/>
                <span className="text-xl font-semibold text-gray-800">
                    Window-Shopping</span>
                </Link>
                <div className="flex items-center gap-6 text-gray-600">
                <Link to="/" >HOME</Link>
                <Link to="/cart">CART</Link>
                {user ? (
                    <div className="flex items-center gap-4">
                        <span className="font-medium text-green-700">Hi,{user?.name}</span>
                        <button className="bg-gray-200 px-3 py-1 rounded hover:bg-gray-400" 
                        onClick={handleLogout}>Logout</button>
                        </div>
                ):(
                    <Link to="/login">Login</Link>
                )}
                </div>
            </div>
        </nav>
    )
}