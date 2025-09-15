// router/index.js or similar
import { createBrowserRouter } from 'react-router-dom';
import App from '../App';
import AdminPanel from '../pages/AdminPanel';
import AllProducts from '../pages/AllProducts';
import AllUsers from '../pages/AllUsers';
import ForgotPassword from '../pages/ForgotPassword';
import Home from '../pages/Home';
import Login from '../pages/Login';
import Signup from '../pages/Signup';
import AdminEditProduct from '../components/adminCart/AdminEditProduct';
import ProdutcDetails from '../pages/ProdutcDetails';
import Cart from '../pages/Cart';
import SearchProduct from '../pages/SearchProduct';
import SingleCategoryProduct from '../components/allProduct/SingleCategoryProduct';
import Checkout from '../components/order';
import AddNewAddress from '../components/AddNewAddress';
import Summary from '../components/order/Summary';
import Payment from '../components/order/Payment';
import Address from '../components/order/Address';
import Success from '../pages/Success';
import Cancel from '../pages/Cancel';


const router = createBrowserRouter([
  {
    path: '/',
    element: <App />, // App should include <Outlet />
    children: [
      { index: true, element: <Home /> },
      { path: 'login', element: <Login /> },
      { path: 'signup', element: <Signup /> },
      { path: 'forgot-password', element: <ForgotPassword /> },
      { path: 'product-category/:categoryName', element: <SingleCategoryProduct /> },
      { path: 'product/:categoryName', element: <ProdutcDetails /> },
      { path: 'search', element: <SearchProduct  /> },
      // { path: 'viewcart', element: <Checkout /> },
      
        {
          path: "checkout",
          element: <Checkout />, // this has stepper + <Outlet/>
          children: [
            { path: "cart", element: <Cart /> },
            { path: "address", element: <Address /> },
            // { path: "address", element: <AddNewAddress /> },
            { path: "payment", element: <Payment /> },
            { path: "summary", element: <Summary /> },
            { path: "success", element: <Success /> },
            { path: "cancel", element: <Cancel /> },
          ],
      },

      {
        path: 'admin-panel',
        element: <AdminPanel />, // AdminPanel must include <Outlet />
        children: [
          { path: 'all-users', element: <AllUsers /> },
          { 
             path: 'all-products', 
             element: <AllProducts />, 
             children:[
                 { path: 'update-product', element: <AdminEditProduct /> }
             ]
            },
        ]
      }
    ]
  }
]);

export default router;
