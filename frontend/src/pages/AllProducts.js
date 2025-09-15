import React, { useEffect, useState } from 'react';
import UploadProduct from '../components/UploadProduct';
import SummaryApi from '../config/api';
import AdminProductCarts from '../components/adminCart/AdminProductCarts';
import toast from 'react-hot-toast';

const AllProducts = () => {
  const [openUploadProduct, setOpenUploadProduct] = useState(false);
  const [allProduct, setAllProducts] = useState([]);

  // console.log('allProduct ', allProduct);
  const fetchAllProducts = async () => {
    try {
      const response = await fetch(SummaryApi.allProducts.url, {
        method: SummaryApi.allProducts.method,
        credentials: 'include',
      });
      const responseData = await response.json();
      
      if(responseData.success){
        toast.success(responseData.success)
        setAllProducts(responseData?.data || []);
      }
    } catch (error) {
      console.error('Error fetching products:', error);
    }
  };

  useEffect(() => {
    fetchAllProducts();
  }, []);

  return (
    <div>
      <div className='bg-white py-2 px-4 flex items-center justify-between'>
        <h2 className='text-lg font-bold'>All Products</h2>
        <button
          className='border-2 border-red-500 text-red-500 hover:bg-red-500 py-2 px-4 rounded-full hover:text-white transition-all font-semibold'
          onClick={() => setOpenUploadProduct(true)}
        >
          Upload Product
        </button>
      </div>
      
      <div className='flex gap-4 py-4 flex-wrap items-center h-[calc(100vh-190px)] overflow-y-scroll'>
        {
          allProduct.length === 0 ? (
            <div className='w-full text-center text-gray-500'>
              No products found
            </div>
          ) : (
            allProduct.map((product) => (
              <AdminProductCarts
                key={product._id || product.id} // Prefer unique product ID
                data={product}
                fetchData={fetchAllProducts}
              />
            ))
          )
        }
      </div>


      {openUploadProduct && <UploadProduct fetchData={fetchAllProducts} onClose={() => setOpenUploadProduct(false)} />}
    </div>
  );
};

export default AllProducts;
