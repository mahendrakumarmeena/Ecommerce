import './App.css';
import {  Outlet } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import { useEffect, useState } from 'react';
import { fetchUserDetails } from './service/Opretions/user';
import { UserContext } from './context/index';
import { setUserDetails } from './slice/userSlice';
import { useDispatch, useSelector } from 'react-redux';
import  toast, { Toaster } from 'react-hot-toast';
import SummaryApi from './config/api';


function App() {
  const dispatch = useDispatch();
  const [cartProductCount, setCartProductCount] = useState(0);

  const  fetchUserDetails  = async()=>{
        try{
            const response = await fetch(SummaryApi.current_user.url,{
                credentials:"include",
                method:SummaryApi.current_user.method,
            })

            const data = await response.json();
            // console.log("user data",data?.data);
            if(data.success){
                dispatch(setUserDetails(data?.data))

            }

            return data;
        }catch(error){
            //  console.log(" USER DETAIL API ERROR");
        }
  }
  const  fetchCountProduct  = async()=>{
        try{
            const response = await fetch(SummaryApi.countProduct.url,{
                credentials:"include",
                method:SummaryApi.countProduct.method,
            })

            const data = await response.json();
            setCartProductCount(data?.data);
           
        }catch(error){
             toast.error(error);
        }
  }


  useEffect(() => {
    fetchUserDetails();
    fetchCountProduct();
  }, []);

  return (
    <>
        <UserContext.Provider value={{ fetchUserDetails , fetchCountProduct, cartProductCount}}>
            <Header />
            <main className="min-h-[calc(100vh-120px)] pt-16">
              <Outlet/>
            </main>
            <Footer />
            <Toaster position="top-center" />
        </UserContext.Provider>
    </>
  );
}

export default App;
