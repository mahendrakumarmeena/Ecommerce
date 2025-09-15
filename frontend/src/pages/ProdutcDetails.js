import { useCallback, useEffect, useState } from 'react';
import { FaStar, FaStarHalf } from 'react-icons/fa6';
import { useParams } from 'react-router-dom';
import CategoryProduct from '../components/allProduct/CategoryProduct';
import SummaryApi from '../config/api';
import dispayConvertCurrency from '../helpers/converCurrency';
import AddToCart from '../components/AddToCart';
import CalculateDiscount from '../helpers/offer';

const ProdutcDetails = () => {

    const [data, setData] = useState({
        productName:"",
        brandName:"",
        category:"",
        productImage:[],
        description:"",
        price:"",
        sellingPrice:""
    });
    const [loading, setLoading] = useState(false);
    const productImageLoading = new Array(4).fill(0);
    const params = useParams();
    const productId = params.categoryName;
    const [activeImage, setActiveImage] = useState("");
    const [zoomImageCoordinate,setZoomCoordinate] = useState({
        x:0,
        y:0,
    })
    const [zoomImage, setZoomImage] = useState(false);
    const Category = data?.category;
//    console.log("data ",Category);

    const fetchProductDetails = async()=>{
        setLoading(true);
       const response = await fetch(`${SummaryApi.getProductDetails.url}?productId=${productId}`, {
            method: SummaryApi.getProductDetails.method, // likely "GET"
            credentials: "include",
            headers: {
                "Content-Type": "application/json",
            },
        });
        setLoading(false);

        const responseData = await response.json();
        setData(responseData.data);
        setActiveImage(responseData?.data?.productImage?.[0]?.url)
    }

    useEffect(()=>{
        fetchProductDetails();
    },[productId]);

    const handleMouseEnterProduct = (imgUrl)=>{
        setActiveImage(imgUrl?.url);
    }

    const handleZoom = useCallback((e) =>{
        const {left, top, width, height}= e.target.getBoundingClientRect();

        const x = (e.clientX - left) / width;
        const y = (e.clientY - top) / height;

        setZoomCoordinate({
            x,
            y,
        })
        setZoomImage(true);
    },[zoomImageCoordinate])

    const hadndleLeaveZoomImage = () =>{
        setZoomImage(false);
    }

    return (
        <div className='container mx-auto p-4'>
            <div className='min-h-[200px] flex flex-col lg:flex-row gap-4'>
                 
                 <div className='h-96 flex flex-col lg:flex-row-reverse gap-4'>
                            <div className='lg:h-96 lg:w-96 h-[300px] w-[300px] bg-slate-200'>
                                 <img src={activeImage} className='h-full w-full object-contain mix-blend-multiply' onMouseMove={(e)=>handleZoom(e)} onMouseLeave={hadndleLeaveZoomImage}/>

                                {/* Product zoom */}
                                {
                                    zoomImage && (
                                    <div className="hidden lg:block overflow-hidden absolute min-w-[500px] min-h-[400px] bg-slate-200 p-16 right-[430px] top-20 z-50 rounded">
                                        <div
                                            className="h-full w-full mix-blend-multiply min-h-[400px] min-w-[500px] p-40 scale-125"
                                            style={{
                                            backgroundImage: `url(${activeImage})`,
                                            backgroundRepeat: 'no-repeat',
                                            backgroundPosition: `${zoomImageCoordinate.x * 100}% ${zoomImageCoordinate.y * 100}%`
                                            }}
                                        />
                                    </div> 
                                    )
                                }
                            </div>
                     

                            <div className='h-full'>
                                {
                                    loading ? (
                                        <div className='flex gap-2 lg:flex-col overflow-scroll scrollbar-none h-full'>
                                            {
                                                productImageLoading.map((_, index) => (
                                                <div className='h-20 w-20 bg-slate-200 rounded animate-pulse' key={`loadingImage-${index}`} />
                                                ))

                                            }
                                        </div>
                                    ) : (
                                        
                                        <div className='flex gap-2 lg:flex-col overflow-scroll scrollbar-none h-full'>
                                            {
                                                data?.productImage?.map((img, index) => (
                                                    <div className="h-20 w-20 bg-slate-200 rounded p-1 " key={index}>
                                                        <img
                                                            src={img?.url}
                                                            alt={`Product image ${index + 1}`}
                                                            className="w-full h-full object-scale-down mix-blend-multiply cursor-pointer"
                                                            onMouseEnter={()=>handleMouseEnterProduct(img)}
                                                            onClick={()=>handleMouseEnterProduct(img)}
                                                        />
                                                    </div>
                                                ))
                                            }
                                        </div>
                                    )
                                }
                            </div>
                 </div>

                 {
                    loading ? (
                            <div className='grid gap-1 w-full'>
                                <p className='bg-slate-200 animate-pluse h-6 lg:h-8 w-full rounded-full px-5 py-2 inline-block'>
                                   
                                </p>
                                <h2 className='text-2xl lg:text-4xl font-medium lg:h-8 h-6 bg-slate-200 animate-pulse rounded '>
                                    
                                </h2>
                                <p className='capitalize lg:h-8 text-slate-300 bg-slate-200 min-w-[200px] animate-pulse h-6 rounded '>
                                 
                                </p>

                                <div className='text-red-500 lg:h-8 flex items-center gap-2'>
            
                                </div>

                                <div className='flex items-center gap-2 text-2xl font-medium my-2'>
                                    <p className='bg-slate-200 w-full h-6 rounded lg:h-8'></p>
                                    <p className='text-slate-400 line-through h-6 lg:h-8 animate-pulse bg-slate-200 w-full rounded'></p>
                                </div>

                                <div className='flex items-center gap-3 my-2'>
                                    <button className='h-6 bg-slate-200 lg:h-8 rounded animate-pulse w-full '>

                                    </button>
                                    <button className='h-6 lg:h-8 bg-slate-200 rounded animate-pulse w-full '>
                                       
                                    </button>
                                </div>

                                <div>
                                    <p className='text-slate-600 bg-slate-200 font-medium my-1 animate-pulse w-full h-6 rounded lg:h-8'></p>
                                    <p className='bg-slate-200 animate-pulse w-full h-6 rounded lg:h-12'></p>
                                </div>
                            </div>
                    ) : (
                        <div className=' flex flex-col gap-1'>
                            <p className='bg-red-200 text-red-500 rounded-full px-2 inline-block w-fit'>
                                {data?.brandName}
                            </p>
                            <h2 className='text-2xl lg:text-4xl font-medium '>
                                {data?.productName}
                            </h2>
                            <p className='capitalize text-slate-300 '>
                                {data?.category}
                            </p>

                            <div className='text-red-500 flex items-center gap-2'>
                                <FaStar/>
                                <FaStar/>
                                <FaStar/>
                                <FaStar/>
                                <FaStarHalf/>
                            </div>

                           <div className="flex gap-2 items-center">
                                <p className="font-medium text-red-500">
                                {dispayConvertCurrency(data?.sellingPrice)}
                                </p>
                                <p className="line-through text-slate-500 text-sm">
                                {dispayConvertCurrency(data?.price)}
                                </p>
                                <p className=" text-green-600 text-sm">
                                    <CalculateDiscount SP={data?.sellingPrice} P={data?.price}/>
                                </p>
                            </div>

                            <div className='flex items-center gap-3 my-2'>
                                <button className='border-2 p-1 border-red-600 px-3 rounded min-w-[100px] text-red-500 font-medium hover:bg-red-500 hover:text-white'>
                                    Buy
                                </button>
                                <button className='border-2 px-3 py-1 border-red-600 rounded min-w-[100px] font-medium text-white bg-red-500 hover:text-red-500 hover:bg-white'  onClick={(e) => AddToCart(e, data._id)}>
                                    Add to Cart
                                </button>
                            </div>

                            <div>
                                <p className='text-slate-600 font-medium my-1 '>Description</p>
                                <p>{data?.description}</p>
                            </div>
                        </div>
                    )
                 }
            </div>

            {
                data?.category && (
                        <CategoryProduct Category={Category} heading="Recommended Products" />
                )
            }
        </div>
    )
}

export default ProdutcDetails
