import './App.css';
import Navbar from './Components/Navbar/Navbar';
import{ BrowserRouter, Routes, Route } from 'react-router-dom'; 
import Product from './Pages/Product';
import Shop from './Pages/Shop';
import ShopCategory from './Pages/ShopCategory';
import Cart from './Pages/Cart';
import LoginSignup from './Pages/LoginSignup';
import Footer from './Components/Footer/Footer';
import men_banner from './Assets/banner_mens.png';
import women_banner from './Assets/banner_women.png';
import kid_banner from './Assets/banner_kids.png';
import ShopContextProvider from './Context/ShopContext';


function App() {
  return (
    <ShopContextProvider>


    <div >
      
<BrowserRouter>

      <Navbar/>
      <Routes>
        <Route path='/' element={<Shop/>}/>
        <Route path='/mens' element={<ShopCategory banner={men_banner} Category="men" />}/>
        <Route path='/womens' element={<ShopCategory banner={women_banner} Category="women" />}/>
        <Route path='/kids' element={<ShopCategory banner={kid_banner} Category="kid" />}/>
        <Route path= "/product" elements={<Product/>}>
        <Route path=':productID'element={<Product/>}/>

        </Route>
        <Route path='/cart' element={<Cart/>}/>
        <Route path='/login' element={<LoginSignup/>}/>
        


      </Routes>
      <Footer />
     </BrowserRouter> 
    </div>
    </ShopContextProvider>
  );
}

export default App;

