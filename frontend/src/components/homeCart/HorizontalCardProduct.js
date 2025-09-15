import React, { useContext, useEffect, useRef, useState } from 'react'
import { fetchSingleCategoryData } from '../../service/Opretions/prduct';
import dispayConvertCurrency from '../../helpers/converCurrency';
import { FaAngleLeft, FaAngleRight } from 'react-icons/fa6';
import { Link } from 'react-router-dom';
import AddToCart from '../AddToCart';
import { UserContext } from '../../context';
import CalculateDiscount from '../../helpers/offer';
import ProdutcDetails from '../../pages/ProdutcDetails';

const HorizontalCardProduct = ({Category, heading}) => {

    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const loadingList = new Array(13).fill(null);

    const scrollElement = useRef(0)

    const {fetchCountProduct}  = useContext(UserContext);
    
      const handleAddToCartProduct = async(e,id)=>{
          await AddToCart(e,id);
          fetchCountProduct();
      }

      const handleViewProduct = (e)=>{
        ProdutcDetails();
      }
    const fetchData = async()=>{
        setLoading(true);
        const categoryProduct = await fetchSingleCategoryData(Category);
         setLoading(false);
        setData(categoryProduct.data || []);
    }

      useEffect(() => {
        if(!Category) return
        fetchData();
      }, [Category]);

    const scrollRight = ()=>{
        scrollElement.current.scrollLeft += 300;
    }
    const scrollLeft = ()=>{
        scrollElement.current.scrollLeft -= 300;
    }

  return (
    <div className='container mx-auto px-4  my-6 relative'>
        <h2 className='text-2xl py-2 font-semibold '>{heading}</h2>
       {/* {Category} */}
          <div className='flex items-center gap-4 md:gap-6 overflow-scroll scrollbar-none transition-all' ref={scrollElement}>
            <button
                onClick={scrollLeft}
                className='bg-white shadow-md rounded-full p-2 text-lg absolute left-0 hidden md:block'
            >
                <FaAngleLeft />
            </button>
            <button
                onClick={scrollRight}
                className='bg-white shadow-md text-lg rounded-full p-2 absolute right-0 hidden md:block'

            >
                <FaAngleRight />
            </button>
               {
                 loading  ? (
                     loadingList.map((product, index)=>{
                       return(
                        <div className='w-full min-w-[280px] md:min-w-[320px] h-36 bg-white rounded-sm shadow-sm max-w-[280px] md:max-w-[320px] flex '>
                            <div className='bg-slate-200 h-full pl-2 p-2 min-w-[120px] md:min-w-[145px] animate-pulse'>
                                
                            </div>
                            <div className='grid p-4 w-full gap-3'>
                                <h2 className='font-medium text-base md:text-lg line-clamp-1 p-1 animate-pulse rounded-full bg-slate-200 '></h2>
                                <p className=' text-slate-500 capitalize p-1 animate-pulse rounded-full bg-slate-200 '></p>
                                <div className='flex gap-1'>
                                   <p className='font-medium text-red-500 p-1 animate-pulse rounded-full bg-slate-200 w-full  '></p>
                                   <p className='line-through text-slate-500 p-1 animate-pulse rounded-full bg-slate-200 w-full'></p>
                                </div>
                                <button className=' text-sm text-white px-3 rounded-full pb-1 p-1 animate-pulse  bg-slate-200 '>
                        
                                </button>
                            </div>
                        </div>
                       )
                   })
                 ) :
                   (
                        data.map((product, index)=>{
                            return(
                                <Link to={'product/'+product?._id} className='w-full min-w-[280px] md:min-w-[320px] h-36 bg-white rounded-sm shadow-sm max-w-[280px] md:max-w-[320px] flex '>
                                    <div className='bg-slate-200 h-full pl-2 p-2 min-w-[120px] md:min-w-[145px]'>
                                        <img src={product?.productImage?.[0]?.url} key={index} className='object-scale-down h-full hover:scale-110 transition-all rounded mx-auto'/>
                                    </div>
                                    <div className='grid p-4'>
                                        <h2 className='font-medium text-base md:text-lg line-clamp-1'>{product?.productName}</h2>
                                        <p className=' text-slate-500 capitalize'>{product?.category}</p>
                                        <div className='flex gap-1'>
                                            <p className='font-medium text-red-500'>{dispayConvertCurrency(product?.sellingPrice)}</p>
                                            <p className='line-through text-slate-500'>{dispayConvertCurrency(product?.price)}</p>
                                            <p className=" text-green-600 text-sm">
                                                <CalculateDiscount SP={product?.sellingPrice} P={product?.price}/>
                                            </p>
                                        </div>
                                        <div className='flex items-center justify-center gap-1 '>
                                            {/* <button className="bg-green-100 hover:bg-red-600 lg:w-20 w-20 text-sm text-green-600 px-3 py-1"  onClick={(e)=>handleViewProduct(e)}>
                                            View Product
                                            </button> */}
                                            <button className="bg-red-500 hover:bg-red-600 lg:w-28 w-24 text-sm text-white px-3 py-1 rounded-full"  onClick={(e) => handleAddToCartProduct(e, product._id)}>
                                            Add to cart
                                            </button>
                                        </div>
                                    </div>
                                </Link>
                            )
                        })
                    )
                }
          </div>
    </div>
  )
}

export default HorizontalCardProduct;
