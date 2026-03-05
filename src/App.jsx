import {Provider} from 'react-redux';
import {Store} from './app/store'
import { Outlet } from "react-router-dom";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";

function App(){
  return(
    <div>
      <Provider store={Store}>
        <div className= "flex flex-col min-h-screen bg-blue-100">
        <Navbar />
        <main className='flex-grow container mx-auto px-4 py-6'>
          <Outlet/>
          </main>
        <Footer/>
        </div>
      </Provider>
    </div>
  )
}
export default App;