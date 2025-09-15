import React, { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import SummaryApi from '../config/api'
import toast from 'react-hot-toast';
import SearchProductList from '../components/SearchProductList';

const SearchProduct = () => {

    const query = useLocation();
    const [data, setData] = useState([]);
    
    const fetchProduct = async() =>{
          const toastId = toast.loading("Loading.......");
          try{
                const response = await fetch(SummaryApi.searchProduct.url + query.search)

                const responseData = await response.json();
                // console.log(responseData.data)

                setData(responseData.data)
          }finally{
            toast.dismiss(toastId);
          }
    }

    useEffect(()=>{
       fetchProduct();
    },[query])

  return (
    <div>
        <p className='text-lg font-semibold my-3'> Search product : {data.length}</p>

        {
            data.length === 0 && (
              <p className='bg-white text-lg text-center'>No Data Found.....</p>
            )
        }
        {
          data.length !==0 && (
                  <SearchProductList data={data}/>
          )
        }
    </div>
  )
}

export default SearchProduct
