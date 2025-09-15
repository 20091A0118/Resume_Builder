import {Routes,Route} from 'react-router-dom'
import Home from './component/Home';
import About from './component/About';
import Service from './component/Service';
import Navbar from './component/Navbar';
import Nomatch from './component/Nomatch';
import Product from './component/Product';
import Best from './component/Best';
import New from './component/New';
import Order from './component/Order';
import User from './component/User';
import Userdet from './component/Userdet';
import Profile from './component/Profile';
import Login from './component/Login';
import Signup from './component/Signup';
import RequiredAuth from './component/RequiredAuth';
import { AuthProvider } from './component/auth';
import Loginsuccess from './component/Loginsuccess';
import Signupsuccess from './component/Signupsuccess';

// import Project from './component/Project';
function App() {
  return (
    <div className="App">
      
      
      <AuthProvider>
        <Navbar/>
        
        <Routes>
        <Route path='/' element={<Home/>}></Route>
        <Route path='/about' element={<About/>}></Route>
        <Route path='/service' element={<Service/>}/>
        <Route path='*' element={<Nomatch/>}></Route>
        <Route path="/product" element={<Product/>}>
          <Route path="new" element={<New/>}/>
          <Route path="best" element={<Best/>}/>
          <Route index element={<New/>}/>
        </Route>
        <Route path="/order" element={<Order/>}></Route>
        <Route path="/user" element={<User/>}>
        <Route path="/userid" element={<Userdet/>}></Route>
        </Route>
        <Route path="/signup" element={<Signup/>}/>
        <Route path="/profile" element=
        {<RequiredAuth><Profile/></RequiredAuth>}/>
        
        <Route path="/login" element={<Login/>}></Route>
        <Route path="/loginsuccess" element={<Loginsuccess/>}></Route>
        <Route path="/signupsuccess" element={<Signupsuccess/>}/>
        </Routes>
        {/* <Project/> */}
      </AuthProvider>
    </div>
  );
}

export default App;
