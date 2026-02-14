import './App.css'
import Header from './component/common/Header'
import Footer from './component/common/Footer'
import Products from './component/product/Products'
import Login from './component/feature/auth/Login'
import Cart from './component/cart/Cart'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Navbar from './component/common/Navbar'
import Logout from './component/feature/auth/Logout'
import AuthGuard from './component/AuthGuard'
import AuthProvider from './context/AuthProvider'
import Register from './component/feature/auth/Register'
import CartProvider from './context/CartProvider'
import ProductProvider from './context/ProductProvider'

function App() {
  return (
    <>
      <AuthProvider>
        <ProductProvider>
          <CartProvider>
            <BrowserRouter>
              <Header title="MSSU-Mumbai"></Header>
              <Navbar></Navbar>
              <Routes>
                <Route path='login' element={<Login></Login>}></Route>
                <Route path='register' element={<Register></Register>}></Route>
                <Route path='products' element={<Products></Products>}></Route>
                <Route path='cart/:name' element={
                  <AuthGuard>
                    <Cart></Cart>
                  </AuthGuard>
                }></Route>
                <Route path='logout' element={<Logout></Logout>}></Route>
                <Route path='*' element={<Navigate to='/login' replace></Navigate>}></Route>
              </Routes>
              <Footer></Footer>
            </BrowserRouter>
          </CartProvider>
        </ProductProvider>
      </AuthProvider>
    </>
  )
}
export default App


//i am building ecommerce website in react native and now i have to add feature to show total count of cart product in navbar but i don't understand the logic tell me as professional developer.