import React, { useContext, useEffect, useState } from 'react'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import productCategory from '../../helpers/productCategory';
import SummaryApi from '../../config/api';
import dispayConvertCurrency from '../../helpers/converCurrency';
import AddToCart from '../AddToCart';
import { UserContext } from '../../context';
import CalculateDiscount from '../../helpers/offer';


const SingleCategoryProduct = () => {
    const params = useParams();
    const [data,setData] = useState([]);
    const navigate = useNavigate();
    const location = useLocation()
    const urlSearch = new URLSearchParams(location.search);
    const urlCategoryList = urlSearch.getAll('category');
    const categoryObject = {};
    urlCategoryList.forEach((cat) => {
        categoryObject[cat] = true;
    });
    const [selectCategory, setSelectCategory] = useState(categoryObject)
    const [filterCategoryList, setFilterCategoryList] = useState([])
    const {fetchCountProduct}  = useContext(UserContext);
    const [sortBy, setSortBy] = useState("");
    
    const fetchData = async()=>{
        const response = await fetch(SummaryApi.filterProduct.url,{
            method:SummaryApi.filterProduct.method,
            credentials:"include",
            headers:{
                'Content-type':'application/json'
            },
            body: JSON.stringify({
                categoryList:filterCategoryList,
            })
        });

        const responseData = await response.json();

        setData(responseData?.data);
    }

    useEffect(()=>{
        fetchData();
    },[filterCategoryList])

    const handleSelectCategory = (e)=>{
        const {name, value, checked} = e.target
        
        setSelectCategory((prev)=>{
            return{
                ...prev,
                [value]:checked,
            }
        })
    }

    useEffect(() => {
        const arrayOfCategory = Object.keys(selectCategory).map((categoryKeyName)=>{
            if(selectCategory[categoryKeyName]){
                return categoryKeyName
            }
            return null
        }).filter(el=> el)

        setFilterCategoryList(arrayOfCategory);

        const searchParams = new URLSearchParams();
        arrayOfCategory.forEach((cat) => searchParams.append("category", cat));

        navigate(`?${searchParams.toString()}`);
    }, [selectCategory]);

     const handleAddToCartProduct = async(e,id)=>{
      await AddToCart(e,id);
      fetchCountProduct();
  }

  const handleOnChangeByValue = (e)=>{
       const {value} = e.target;
       setSortBy(value);
       if(value === 'asc'){
          setData(prev=> prev.sort((a,b)=>a.sellingPrice - b.sellingPrice))
       }
       if(value === 'dsc'){
          setData(prev=> prev.sort((a,b)=>b.sellingPrice - a.sellingPrice))
       }
  }

  useEffect(()=>{

  },[sortBy])

 

  return (
    <div className="container mx-auto p-4">
      {/* desktop version */}
      <div className="hidden lg:grid grid-cols-[200px_1fr] gap-4">
        {/* Left side */}
        <div className="bg-white p-2 min-h-[calc(100vh-120px)] overflow-y-scroll">
          {/* sort by */}
          <div>
            <h3 className="text-base uppercase font-medium border-b text-slate-500 border-slate-300">
              Sort by
            </h3>

            <form className="text-sm flex flex-col gap-2 py-2">
              <div className="flex items-center gap-3">
                <input type="radio" name="sortBy" value={"asc"} checked={sortBy === 'asc'} onChange={handleOnChangeByValue} />
                <label>Price - Low to High</label>
              </div>
              <div className="flex items-center gap-3">
                <input type="radio" name="sortBy" value={"dsc"} checked={sortBy === 'dsc'} onChange={handleOnChangeByValue}/>
                <label>Price - High to Low</label>
              </div>
            </form>
          </div>

          {/* Filter by */}
          <div>
            <h3 className="text-base uppercase font-medium border-b text-slate-500 border-slate-300">
              Category
            </h3>

            <form className="text-sm flex flex-col gap-2 py-2">
              {productCategory.map((category, index) => (
                <div
                  className="flex items-center gap-3"
                  key={index + "-categoryName"}
                >
                  <input
                    type="checkbox"
                    name="categoryName"
                    value={category.value}
                    id={category.value}
                    checked={!!selectCategory[category.value]}
                    onChange={handleSelectCategory}
                  />
                  <label htmlFor={category.value}>{category.label}</label>
                </div>
              ))}
            </form>
          </div>
        </div>

        {/* Right Side */}
        <div className="bg-gray-50 p-2 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {data.length === 0 ? (
            <p className="text-gray-500">No products found</p>
          ) : (
            data.map((product) => (
              <Link to={`/product/${product?._id}`}
                key={product._id}
                className="bg-white h-96 p-3 rounded shadow hover:shadow-lg transition"
              >
                       <div className="bg-slate-200 h-44 flex justify-center items-center  rounded">
                            <img
                                src={product?.productImage?.[0]?.url}
                                alt={product?.productName}
                                className="object-contain h-40 transition-transform duration-200 hover:scale-110 mix-blend-multiply"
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
                            {/* <p>Rating Review</p> */}
                            <button className="bg-red-500 hover:bg-red-600 text-sm text-white px-3 py-1 rounded-full"  onClick={(e) => handleAddToCartProduct(e, product._id)}>
                                Add to cart
                            </button>
                </div>
             </Link>
            ))
          )}
        </div>
      </div>
    </div>
  )
}

export default SingleCategoryProduct
