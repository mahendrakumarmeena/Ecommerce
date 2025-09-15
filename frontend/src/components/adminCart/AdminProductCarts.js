import React, { useState } from 'react'
import { MdModeEditOutline } from 'react-icons/md';
import AdminEditProduct from './AdminEditProduct';
import {useNavigate} from 'react-router-dom';
import dispayConvertCurrency from '../../helpers/converCurrency';

const AdminProductCarts = ({data, index}) => {
    
  const [editProduct, setEditProduct] = useState(false);
 

  return (
    <div className='bg-white p-4 rounded '>
        <div className='w-40'>
          
          <div className='w-32 h-40 flex justify-center items-center'>
             <img src={data?.productImage?.[0]?.url} width={100} height={100} key={index} className='mx-auto object-fill h-full '/>
          </div>

          <h1 className='text-ellipsis line-clamp-2 '>{data?.productName}</h1>
          
          <div >
                <div className='flex '>
                    <p className='font-semibold'>
                        {
                            dispayConvertCurrency(data?.sellingPrice)
                        }
                    </p>
                    <strike className='text-sm p-1'>
                        {
                            dispayConvertCurrency(data?.price)
                        }
                    </strike>
                </div>
                <div className='w-fit ml-auto bg-green-100 p-2 cursor-pointer hover:bg-green-500 hover:text-white rounded-full' onClick={()=>setEditProduct(true)}>
                    <MdModeEditOutline/>
                </div>
          </div>

            {
                editProduct && (
                    <AdminEditProduct onClose={()=>setEditProduct(false)} productData={data}/>
                )
            }
        </div>
    </div>
  )
}

export default AdminProductCarts
