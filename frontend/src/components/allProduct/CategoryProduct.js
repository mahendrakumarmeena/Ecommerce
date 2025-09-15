import { useContext, useEffect, useState } from 'react';
import { FaAngleRight } from 'react-icons/fa6';
import { Link, NavLink, useParams } from 'react-router-dom';
import dispayConvertCurrency from '../../helpers/converCurrency';
import { fetchSingleCategoryData } from '../../service/Opretions/prduct';
import AddToCart from '../AddToCart';
import { UserContext } from '../../context';
import CalculateDiscount from '../../helpers/offer';

const CategoryProduct = ({Category, heading }) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const loadingList = new Array(13).fill(null);
  const {fetchCountProduct}  = useContext(UserContext);

  const handleAddToCartProduct = async(e,id)=>{
      await AddToCart(e,id);
      fetchCountProduct();
  }

  const fetchData = async () => {
    setLoading(true);
    try {
      const categoryProduct = await fetchSingleCategoryData(Category);

      setData(categoryProduct.data);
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

  return (
    <div className="container mx-auto px-4 h-90  my-6 relative bg-slate-50">
      <h2 className="text-2xl py-2 font-semibold">{heading}</h2>

      <div className="relative">

        {/* Scrollable Product List */}
        <div
          className=" grid grid-cols-[repeat(auto-fit,minmax(300px,320px))] justify-between  md:gap-6 overflow-x-scroll  transition-all"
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
                  <Link to={`/product/${product?._id}`}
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
                                <p className="font-medium text-red-500">
                                {dispayConvertCurrency(product?.sellingPrice)}
                                </p>
                                <p className="line-through text-slate-500 text-sm">
                                {dispayConvertCurrency(product?.price)}
                                </p>
                                <p className=" text-green-600 text-sm">
                                    <CalculateDiscount SP={product?.sellingPrice} P={product?.price}/>
                                </p>
                            </div>
                            <button className="bg-red-500 hover:bg-red-600 text-sm text-white px-3 py-1 rounded-full" onClick={(e)=>handleAddToCartProduct(e,product._id)}>
                                Add to cart
                            </button>
                        </div>
                    </Link>
               ))
            )
          }
        </div>
      </div>
    </div>
  );
};

export default CategoryProduct;
