import React from 'react'
import success from '../assest/success.gif'
import { useNavigate } from 'react-router-dom'

const Success = () => {
    const navigate = useNavigate();

  return (
    <div className='bg-slate-200 flex-col  max-w-md mx-auto m-2 rounded w-full h-full items-center p-4 justify-center'>
       <div className='flex-col flex justify-center items-center'>
          <img 
            src={success}
            width={300}
            height={200}
            />
            <p className='text-green-600 font-bold text-xl'>Paymetn Success</p>
            <button className='p-2 my-2 border-2 border-green-500 rounded font-semibold text-green-500 hover:bg-green-500 hover:text-white' onClick={()=>navigate('/order')}> See Order</button>
       </div>
    </div>
  )
}

export default Success
