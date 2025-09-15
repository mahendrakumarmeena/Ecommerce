import { useContext, useEffect, useState } from 'react';
import { MdDelete } from 'react-icons/md';
import { ImInfo } from "react-icons/im";
import PlatformFee from '../components/PlatformFee';
import SummaryApi from '../config/api';
import { UserContext } from '../context';
import converCurrency from '../helpers/converCurrency';
import CalculateDiscount from '../helpers/offer';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { setCart } from '../slice/checkout';

const Cart = ({onNext}) => {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(false);
    const {cartProductCount,fetchCountProduct} = useContext(UserContext);
    const loadingCart = new Array(cartProductCount).fill(null);
    const navigate = useNavigate();
    const dispatch  = useDispatch();
    const user = useSelector((state) => state.user);
    const cart = useSelector((state) => state.checkout.cart);

    const fetchData = async () => {
        // const toastId = toast.loading("Loading......");

            const response = await fetch(SummaryApi.viewCartProduct.url, {
                method: SummaryApi.viewCartProduct.method,
                credentials: 'include',
                headers: { 'content-type': 'application/json' }
            });
            const responseData = await response.json();

            if (responseData.success) {
                setData(responseData.data);
                dispatch(setCart(responseData.data));
            }
    };


    const increaseQty = async(id, qty)=>{
         const response = await fetch(SummaryApi.updateCart.url,{
            method:SummaryApi.updateCart.method,
            credentials:"include",
            headers:{
                'content-type':'application/json',
            },
            body:JSON.stringify({quantity:qty+1,productId:id})
         })

         const responseData  = await response.json();

         if(responseData.success){
            fetchData();
         }
    }

    const decreaseQty = async(id, qty)=>{
         if(qty>=2){
            const response = await fetch(SummaryApi.updateCart.url,{
                method:SummaryApi.updateCart.method,
                credentials:"include",
                headers:{
                    'content-type':'application/json',
                },
                body:JSON.stringify({quantity:qty-1,productId:id})
            })

            const responseData  = await response.json();

            if(responseData.success){
                fetchData();
            }
         }
    }

    const removeItemFromCart = async(id)=>{
        // console.log("id",id)
         const response = await fetch(SummaryApi.RemoveItem.url,{
                method:SummaryApi.RemoveItem.method,
                credentials:"include",
                headers:{
                    'content-type':'application/json',
                },
                body:JSON.stringify({productId:id})
            })

            const responseData  = await response.json();

            if(responseData.success){
                fetchData();
                fetchCountProduct();
            }
    }

    const totalQty = data.reduce((previousValue, currentValue)=> previousValue + currentValue.quantity,0);
    const Price = data.reduce((prev,curr)=> prev + (curr?.quantity * curr?.productId?.price), 0)
    const totalPrice = data.reduce((prev,curr)=> prev + (curr?.quantity * curr?.productId?.sellingPrice), 0)
    const Discount = Price - totalPrice;
    const plateformFee = 3;
    const saveMany = Discount-plateformFee;

    const handleLoading = async()=>{
        await fetchData();
    }

    const handleNavigation = ()=>{
        if(!(user?.user?._id)){
            navigate('/login')
        }else{
            navigate('/checkout/address')
        }
    }

    useEffect(() => {
        setLoading(true);
        handleLoading();
        setLoading(false);
    }, []);

  return (
    <div className='container mx-auto'>
        <div className='text-center text-lg '> 
            {
                data.length === 0 && !loading &&(
                    <p className='bg-white py-5'>No Data </p>
                )
            }
        </div>

        <div className='flex flex-col md:flex-row gap-10 lg:gap-8 lg:justify-between p-4'>
            {/* View Product */}
            <div className='w-full max-w-3xl '>
                {
                    loading ? (
                        loadingCart.map((e)=>{
                            <div key={e+'Add to cart loading'} className='w-full bg-slate-200 my-2 h-32 border border-slate-100 animate-pulse rounded'>
                               
                            </div>
                        })
                    ) : (
                        data.map((product,index)=>{
                             return(
                                <div key={product._id+'Add to cart loading'} className='w-full shadow-md lg:ml-56 bg-white my-2 md:h-32 h-40 border border-slate-100 rounded grid grid-cols-[128px,1fr] ' >
                                    <div className='w-32 md:h-32 h-40 bg-slate-200'>
                                          <img src={product?.productId?.productImage[0].url} className='w-full h-full object-scale-down mix-blend-multiply '/>
                                    </div> 

                                    <div className='px-4 py-1 relative'>
                                        <div className='absolute right-0  cursor-pointer p-4' onClick={()=>removeItemFromCart(product?._id)}>
                                            {/* <MdDelete/> */}
                                            <button className='uppercase flex ml-auto text-sm  text-slate-500 font-medium hover:text-blue-600 px-3'>
                                                    Remove <span className='mt-1'><MdDelete/></span>
                                            </button>
                                         </div>
                                        <h2 className='text-lg lg:text-2l text-ellipsis line-clamp-1'>
                                            {product?.productId?.productName}
                                        </h2>
                                        <p className='capitalize text-slate-500 '>{product?.productId?.category}</p>
                                       <div className='flex gap-1'>
                                              <p className=' font-medium text-lg'>{converCurrency(product?.productId?.sellingPrice * product.quantity)}</p>
                                              <p className='text-slate-500 line-through'>{converCurrency(product?.productId?.price)}</p>
                                              <p className=" text-green-600 text-sm">
                                                <CalculateDiscount SP={product?.productId?.sellingPrice} P={product?.productId?.price}/>
                                            </p>
                                        </div>
                                        <div className='md:flex hidden items-center gap-3 mt-2'>
                                            <button className='p-1 border border-red-500 hover:bg-red-500 hover:text-white text-red-500 w-6 h-6 flex justify-center items-center rounded ' onClick={()=>decreaseQty(product?._id, product?.quantity)}>
                                                  -
                                            </button>
                                            <span>{product?. quantity}</span>
                                            <button className='p-1 border border-red-500 text-red-500 hover:bg-red-500 hover:text-white  w-6 h-6 flex justify-center items-center rounded ' onClick={()=>increaseQty(product?._id, product?.quantity)}>
                                                  +
                                            </button>
                                            <button className='ml-auto  border text-green-600 font-medium border-green-500 px-3' onClick={onNext}>
                                                Buy
                                            </button>           
                                        </div>            
                                    </div>
                                </div>
                             )  
                        })
                    )
                }
            </div>

            {/* Summary  */}
            <div className='lg:mt-4 w-full max-w-sm '>
                 {
                    loading ? (
                         <div className='h-36 bg-slate-20 border  border-slate-300 animate-pluse'>
                               Total
                        </div>
                    ) : (
                        <div className=' shadow-md h-80 md:h-80 bg-white gap-3'>
                            <h2 className=' text-xl text-slate-500 px-6 py-1  font-semibold '>PRICE   DETAILS</h2>
                            <div className=' w-full border  text-slate-200'></div>
                            <div className='flex items-center justify-between px-4 mt-2'>
                                <p>Quantity</p>
                                <p>{totalQty}</p>
                            </div>

                            <div className='flex  items-center justify-between px-4 mt-2'>
                                 <p>Price ({totalQty } item)</p>
                                 <p>{converCurrency(Price)}</p>
                            </div>

                            <div className='flex  items-center justify-between px-4 mt-2'>
                                 <p>Discount</p>
                                 <p className='text-green-600'>- {converCurrency(Discount)}</p>
                            </div>


                            <div className="flex items-center justify-between px-4 mt-2">
                                <div className='flex gap-2'>
                                    <p>Platform Fee</p>    
                                    <ImInfo onClick={()=>PlatformFee(converCurrency={converCurrency}, plateformFee={plateformFee})} className='mt-2 '/>
                                </div>

                                <p>{converCurrency(plateformFee)}</p>
                            </div>


                            <div className="border-t-2 mt-4 ml-3 mr-3 border-dotted border-slate-300"></div>
                            <div className='flex items-center justify-between px-4 text-lg mt-2 font-bold'>
                                 <p>Total Price</p>
                                 <p>{converCurrency( totalPrice + plateformFee)}</p>
                            </div>

                            <div className="border-t-2 mt-4 ml-3 mr-3 border-dotted border-slate-300"></div>
                            <div className='flex items-center justify-between px-4 mt-2'>
                                 <p className='text-green-600 font-semibold text-center md:ml-10 text-lg'>You will save { converCurrency(saveMany)} on this order</p> 
                            </div>

                            <button className='text-lg p-2 bg-blue-800 text-white mt-3 w-full font-medium' onClick={handleNavigation}>Continue</button>                    
                        </div>
                    )
                 }
            </div>
        </div>
    </div>
  )
}

export default Cart
