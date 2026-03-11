import './App.css'
import Header from './component/common/Header'
import Footer from './component/common/Footer'
import Products from './component/product/Products'
import Login from './component/feature/auth/Login'
import Cart from './component/cart/Cart'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Navbar from './component/common/Navbar'
import Logout from './component/feature/auth/Logout'
import AuthGuard from './component/guard/AuthGuard'
import AuthProvider from './context/AuthProvider'
import Register from './component/feature/auth/Register'
import CartProvider from './context/CartProvider'
import ProductProvider from './context/ProductProvider'
import OrderProvider from './context/OrderProvider'
import OrderHistory from './component/feature/OrderHistory'
import Users from './component/feature/Users'
import ProtectedRouteHOC from './component/guard/ProtectedRouteHOC';

function App() {
  
  return (
    <>
      <AuthProvider>
        <ProductProvider>
          <CartProvider>
            <OrderProvider>
              <BrowserRouter>
                <div className="app-container">
                  <div className="header-container">
                    <Header title="MSSU-Mumbai"></Header>
                  </div>
                  <Navbar></Navbar>
                  <div className="main-content">
                    <Routes>
                      <Route path='login' element={<Login></Login>}></Route>
                      <Route path='register' element={<Register></Register>}></Route>
                      <Route path='products' element={<Products></Products>}></Route>
                      <Route path='users' element={<Users></Users>}></Route>
                      <Route path='cart/:name' element={
                        <ProtectedRouteHOC></ProtectedRouteHOC>
                        // <AuthGuard>
                        //   <Cart></Cart>
                        // </AuthGuard>
                      }></Route>
                      <Route path='orders' element={
                        <AuthGuard>
                          <OrderHistory></OrderHistory>
                        </AuthGuard>
                      }></Route>
                      <Route path='logout' element={<Logout></Logout>}></Route>
                      <Route path='*' element={<Navigate to='/login' replace></Navigate>}></Route>
                    </Routes>
                  </div>
                  <Footer></Footer>
                </div>
              </BrowserRouter>
            </OrderProvider>
          </CartProvider>
        </ProductProvider>
      </AuthProvider>
    </>
  )
}
export default App


//i am building ecommerce website in react native and now i have to add feature to show total count of cart product in navbar but i don't understand the logic tell me as professional developer.