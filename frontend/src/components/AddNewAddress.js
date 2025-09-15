import React, { useState } from 'react'

const AddNewAddress = () => {
    const [formData, setFormData] = useState({
        name:"",
        contactNumber:"",
        buildingName:"",
        colony:"",
        pinCode:"",
        city:"",
        state:"",
    })

    const handleOnChange = (e) =>{
      const {name , value} = e.target;

      setFormData((prev)=>{
        return{
          ...prev,
          [name]:value
        }
      })
  }


  return (
    <div className='absolute opacity-0'>
         <p>Add Delivery address</p>
         <div>
             <p>
                Contact Details
            </p>
         </div>
        
        {/* <form>
             <label>Name : </label>
            <div className='bg-slate-100'>
            <input
                type='name'
                placeholder='enter name....'
                name='name'
                value={formData.value}
                required
                onChange={handleOnChange}
                className='w-full p-2 h-full outline-none bg-transparent'
            />  
            </div>

        </form> */}
    </div>
  )
}

export default AddNewAddress
