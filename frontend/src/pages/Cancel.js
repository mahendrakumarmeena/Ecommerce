import React from 'react'
import cancel from '../assest/cancel.gif'
import { useNavigate } from 'react-router-dom'

const Cancel = () => {
    const navigate = useNavigate();
  return (
      <div className='bg-slate-200 flex-col  max-w-md mx-auto m-2 rounded w-full h-full items-center p-4 justify-center'>
         <div className='flex-col flex justify-center items-center'>
            <img 
              src={cancel}
              width={200}
              height={200}
              />
              <p className='mt-6 text-red-600 font-bold text-xl'>Paymetn Cancel</p>
              <button className='p-2 my-2 border-2 border-red-500 rounded font-semibold text-red-500 hover:bg-red-500 hover:text-white' onClick={()=>navigate('/checkout/cart')}> Go to Cart</button>
         </div>
      </div>
    )
}

export default Cancel
