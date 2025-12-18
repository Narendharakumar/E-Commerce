import {BrowserRouter,Routes,Route,Link} from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Checkout from './pages/Checkout';
import Admin from './admin/Admin';

export default function App(){
 return(
  <BrowserRouter>
   <nav>
    <Link to="/">Home</Link>
    <Link to="/login">Login</Link>
    <Link to="/signup">Signup</Link>
    <Link to="/checkout">Checkout</Link>
    <Link to="/admin">Admin</Link>
   </nav>
   <Routes>
    <Route path="/" element={<Home/>}/>
    <Route path="/login" element={<Login/>}/>
    <Route path="/signup" element={<Signup/>}/>
    <Route path="/checkout" element={<Checkout/>}/>
    <Route path="/admin" element={<Admin/>}/>
   </Routes>
  </BrowserRouter>
 )
}
