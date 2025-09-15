import { useState } from "react";
import SummaryApi from "../../config/api";
import toast from "react-hot-toast";
import { FaCloudUploadAlt } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import FullScrenImage from "../FullScrenImage";
import { CgClose } from "react-icons/cg";
import productCategory from "../../helpers/productCategory";
import uploadImage from "../../helpers/uploadImage";


const AdminEditProduct = ({onClose, productData}) => {

    const [data, setData] = useState({
        // ...productData,
        productName: productData?.productName,
        brandName: productData?.brandName,
        category: productData?.category,
        productImage:productData?.productImage,
        description: productData?.description,
        price: productData?.price,
        sellingPrice: productData?.sellingPrice
    })

    const [openFullScreenImage, setOpenFullScreenImage] = useState(false);
    const [FullScreenImage, setFullScreenImage] = useState("");
    const productId = productData?._id;

    const onChangeHandler = (e) => {
        const { name, value } = e.target
        setData((prev) => ({
        ...prev,
        [name]: value,
        }))
    }


    const handleUploadProduct =async(e)=>{
        const file = e.target.files[0];
        // console.log("file",file);

        const uploadImageCloudinary = await uploadImage(file);

        setData((prev)=>{
        return{
            ...prev,
            productImage:[...prev.productImage, uploadImageCloudinary]
        }
        })
    }

    const producatDeleteHandler = async(index) =>{

        const newProductImage = [...data.productImage];
        newProductImage.splice(index,1);

        setData((prev)=>{
        return{
            ...prev,
            productImage:[...newProductImage]
        }
        })
    }


    const submitHandler = async(e) =>{
        e.preventDefault();
        const toastId = toast.loading("Loading.........");
        try{
        
        const response = await fetch(`${SummaryApi.updateProduct.url}/${productId}`,{
            method:SummaryApi.updateProduct.method,
            credentials:"include",
            headers:{
            'content-type':'application/json'
            },
            body: JSON.stringify(data),
        })

        const responseData = await response.json();

        if(responseData.success){
            toast.success(responseData?.message || "Product uploaded successfully");
            onClose();
        }else{
            toast.error(responseData?.message);
        }
        }catch(error){
        toast.error("Error while uploading product")
        }finally{
        toast.dismiss(toastId);
        }
    }

  return (
     <div className='fixed w-full h-full top-0 left-0 right-0 bottom-0 bg-slate-200 bg-opacity-35 flex justify-center items-center '>
      <div className='bg-white p-4 rounded w-full max-w-2xl h-full max-h-[80%] overflow-hidden'>

        <div className='flex justify-between items-center pb-3'>
          <h2 className='font-bold text-lg'>Edit Product</h2>
          <div className='w-fit ml-auto text-2xl hover:text-red-600 cursor-pointer' onClick={onClose}>
            <CgClose />
          </div>
        </div>

        <form className='grid gap-3 flex-col overflow-y-scroll pr-2  h-full' onSubmit={submitHandler}>
                <label htmlFor='productName' className='mt-3 font-medium'>Product Name:</label>
                <input
                    type='text'
                    id='productName'
                    name='productName'
                    placeholder='Enter product name'
                    className=' p-2 bg-slate-100 border rounded'
                    value={data.productName}
                    onChange={onChangeHandler}
                    required
                />

                <label htmlFor='brandName' className='mt-3 font-medium'>Brand Name : </label>
                <input
                    type='text'
                    id='brandName'
                    name='brandName'
                    placeholder='enter brand name'
                    className='p-2 bg-slate-100 border rounded '
                    value={data.brandName}
                    onChange={onChangeHandler}
                    required
                />

                <label htmlFor='category' className='mt-3 font-medium'>Category Name</label>
                <select
                    name='category'
                    className='p-2 w-full bg-slate-100 border rounded '
                    value={data.category}
                    onChange={onChangeHandler}
                    required
                >
                    <option value="">Select category</option>
                    {
                        productCategory.map((e, index) => (
                            <option value={e.value} key={e.value + index}>
                             {e.label}
                            </option>
                        ))
                    }
                </select>


                <label htmlFor='productImage' className=' mt-3 font-medium'>Product Images :</label>
                <label htmlFor="uploadImageInput">
                    <div className="p-2 bg-slate-100 border rounded h-32 w-full flex items-center justify-center cursor-pointer hover:bg-slate-200 transition">
                        <div className="text-slate-500 flex justify-center items-center flex-col gap-2">
                            <span className="text-4xl">
                                <FaCloudUploadAlt />
                            </span>
                            <p className="text-sm">Upload Product Image</p>
                            <input
                              type="file"
                              name="productImage"
                              id="uploadImageInput"
                              className="hidden"
                              accept="image/*"
                              onChange={handleUploadProduct}
                            />
                        </div>
                    </div>
                </label>


                <div>
                    {
                        data?.productImage[0] ? (
                             <div className='flex items-center gap-2'>
                                {data?.productImage.map((e, index)=>{
                                    return(
                                        <div className='relative group'  key={index}>
                                            <img 
                                                src={e.url} 
                                                alt={e}
                                                width={100} 
                                                height={100} 
                                                className='bg-slate-100 border cursor-pointer' 
                                                onClick={()=>{
                                                    setOpenFullScreenImage(true) 
                                                    setFullScreenImage(e)
                                                }} 
                                                required
                                            />

                                            <div className='absolute bottom-0 right-0 text-white bg-red-500 rounded-full cursor-pointer hidden group-hover:block' 
                                                onClick={()=>producatDeleteHandler(index)}
                                            >
                                               <MdDelete/>  
                                            </div>
                                        </div> 
                                    )
                                })}
                             </div>
                        ) : (
                            <p className='text-xs text-red-500'><sub>*</sub>Please Upload Product</p>
                        )
                    }
                </div>

                <label htmlFor='price' className='mt-3 font-medium'>Price : </label>
                <input
                    type='number'
                    id='price'
                    name='price'
                    placeholder='enter price'
                    className='p-2 bg-slate-100 border rounded '
                    value={data.price}
                    onChange={onChangeHandler}
                    required
                />

                <label htmlFor='sellingPrice' className='mt-3 font-medium'>selling Price : </label>
                <input
                    type='number'
                    id='sellingPrice'
                    name='sellingPrice'
                    placeholder='enter selling price'
                    className='p-2 bg-slate-100 border rounded '
                    value={data.sellingPrice}
                    onChange={onChangeHandler}
                    required
                />

                <label htmlFor='descripiton' className='mt-3 font-medium'>Description: </label>
                <textarea 
                    id="description" 
                    name="description" 
                    className="h-28 bg-slate-100 border resize-none p-1" 
                    placeholder="Enter product description..." 
                    value={data.description} 
                    onChange={onChangeHandler} 
                    cols={5} 
                    rows={3}
                    required
                ></textarea>


                <button type='submit' className='px-3 py-1 bg-red-500 text-white mb-10  hover:bg-red-600 '>
                    Edit Product
                </button>
        </form>

      </div>

      {/* disspaly image full screen */}
       {
            openFullScreenImage && (
                <FullScrenImage
                    onClose={() => setOpenFullScreenImage(false)}
                    imageUrl={FullScreenImage}
                />
            )
        }
    </div>
  )
}

export default AdminEditProduct
