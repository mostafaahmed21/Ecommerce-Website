import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import "../node_modules/font-awesome/css/font-awesome.min.css";
import "../node_modules/bootstrap/dist/css/bootstrap.min.css";
import { BrowserRouter , Route , Routes } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Home from './pages/Home';
import Cart from './pages/Cart';
import Products from './pages/Products';
import Product from './pages/Product';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import Checkout from './pages/Checkout';
import PageNotFound from './pages/PageNotFound';

function App() {

  return (
    <>
        <BrowserRouter>
          <Routes>
            <Route path='/' element={ <Home /> } />
            <Route path='/product' element={ <Products />} />
            <Route path='/product/:id' element={ <Product />} />
            <Route path='/about' element={ <AboutPage />  } />
            <Route path='/contact' element={ <ContactPage />} />
            <Route path='/cart' element={ <Cart />} />
            <Route path='/login' element={ <Login />} />
            <Route path='/register' element={ <Register />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path='*' element={<PageNotFound />} />
            <Route path='/product/*' element={<PageNotFound />} />
          </Routes>
        </BrowserRouter>
    </>
  );
}


export default App;
