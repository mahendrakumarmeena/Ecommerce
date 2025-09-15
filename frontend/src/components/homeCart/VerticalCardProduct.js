import React, { useContext, useEffect, useRef, useState } from 'react';
import { fetchSingleCategoryData } from '../../service/Opretions/prduct';
import dispayConvertCurrency from '../../helpers/converCurrency';
import { FaAngleLeft, FaAngleRight } from 'react-icons/fa6';
import AddToCart from '../AddToCart';
import { Link } from 'react-router-dom';
import { UserContext } from '../../context';
import CalculateDiscount from '../../helpers/offer';
import ProdutcDetails from '../../pages/ProdutcDetails';

const VerticalCardProduct = ({ Category, heading }) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const loadingList = new Array(13).fill(null);

  const scrollElement = useRef(null);
  const {fetchCountProduct}  = useContext(UserContext);
       
  console.log(data)
  const handleAddToCartProduct = async(e,id)=>{
      await AddToCart(e,id);
      fetchCountProduct();
  }

  const handleViewProduct = ()=>{
    ProdutcDetails();
  }
  const fetchData = async () => {
    setLoading(true);
    try {
      const categoryProduct = await fetchSingleCategoryData(Category);
      setData(categoryProduct?.data );
    } catch (err) {
      console.error("Error fetching category data:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if(!Category) return
    fetchData();
  }, [Category]);

  const scrollRight = () => {
    scrollElement.current.scrollLeft += 300;
  };

  const scrollLeft = () => {
    scrollElement.current.scrollLeft -= 300;
  };

  return (
    <div className="container mx-auto px-4 h-90  my-6 relative bg-slate-50">
      <h2 className="text-2xl py-2 font-semibold">{heading}</h2>

      <div className="relative">
        {/* Left Scroll Button */}
        <button
          onClick={scrollLeft}
          className="bg-white shadow-md rounded-full p-2 text-lg absolute left-0 top-1/2 -translate-y-1/2 z-10 hidden md:block"
        >
          <FaAngleLeft />
        </button>

        {/* Scrollable Product List */}
        <div
          className="flex items-start gap-4 md:gap-6 overflow-x-scroll scrollbar-none transition-all scroll-smooth"
          ref={scrollElement}
        >
          {
            loading ? (
               loadingList.map((product, index) => (
                <div
                    key={ index}
                    className="w-full min-w-[240px] md:min-w-[280px] h-72 bg-white rounded-sm shadow-sm max-w-[240px] flex flex-col"
                >
                    <div className="bg-slate-200 h-80 flex justify-center items-center overflow-hidden rounded animate-pulse">
            
                    </div>
                    <div className="grid p-4 gap-2 items-start bg-white">
                        <h2 className="font-medium text-base md:text-lg line-clamp-1 p-1 animate-pulse rounded-full bg-slate-200  ">
                        
                        </h2>
                        <p className="text-slate-500 capitalize p-1 animate-pulse rounded-full bg-slate-200 "></p>
                        <div className="flex gap-2 items-center">
                            <p className="font-medium text-red-500 p-1 animate-pulse rounded-full bg-slate-200 ">
                        
                            </p>
                            <p className="line-through text-slate-500 text-sm p-1 animate-pulse rounded-full bg-slate-200 ">
                            
                            </p>
                        </div>
                        <button className=" text-sm text-white px-3 py-1 animate-pulse rounded-full bg-slate-200 ">
                            
                        </button>
                    </div>
                </div>
                ))
            ) : (
                data.map((product, index) => (
                  <Link to={'product/'+product?._id}
                      key={product._id || index}
                      className="w-full min-w-[240px] md:min-w-[280px] h-72 bg-white rounded-sm shadow-sm max-w-[240px] flex flex-col"
                  >
                        <div className="bg-slate-200 h-80 flex justify-center items-center overflow-hidden rounded">
                            <img
                                src={product?.productImage?.[0]?.url}
                                alt={product?.productName}
                                className="object-contain h-full transition-transform duration-200 hover:scale-110 mix-blend-multiply"
                            />
                        </div>
                        <div className="grid p-4 gap-2 items-start bg-white">
                            <h2 className="font-medium text-base md:text-lg line-clamp-1">
                                {product?.productName}
                            </h2>
                            <p className="text-slate-500 capitalize">{product?.category}</p>
                            <div className="flex gap-2 items-center">
                                <p className="font-medium text-red-600">
                                {dispayConvertCurrency(product?.sellingPrice)}
                                </p>
                                <p className="line-through text-slate-500 text-sm">
                                {dispayConvertCurrency(product?.price)}
                                </p>
                                <p className=" text-green-600 text-sm">
                                    <CalculateDiscount SP={product?.sellingPrice} P={product?.price}/>
                                </p>
                            </div>
                            <div className='flex items-center justify-between gap-1 '>
                                {/* <button className="bg-green-50 font-medium hover:bg-green-600 lg:w-28 w-28 text-sm hover:text-white text-green-800 px-3 py-1 border border-green-800"  onClick={()=>handleViewProduct()}>
                                  View Product
                                </button> */}
                                <button className="bg-red-500 hover:bg-red-600 lg:w-28 w-24 text-sm text-white px-3 py-1 rounded-full"  onClick={(e) => handleAddToCartProduct(e, product._id)}>
                                Add to cart
                                </button>
                            </div>
                        </div>
                    </Link>
               ))
            )
          }
        </div>

        {/* Right Scroll Button */}
        <button
          onClick={scrollRight}
          className="bg-white shadow-md text-lg rounded-full p-2 absolute right-0 top-1/2 -translate-y-1/2 z-10 hidden md:block"
        >
          <FaAngleRight />
        </button>
      </div>
    </div>
  );
};

export default VerticalCardProduct;
