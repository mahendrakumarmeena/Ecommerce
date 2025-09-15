import { useState } from 'react'
import { IoMdClose } from 'react-icons/io'
import { ROLE } from '../helpers/role'
import SummaryApi from '../config/api';
import toast from 'react-hot-toast';

const ChangeUserRoles = ({name, email, role, callFn, onClose, userId}) => {

    const [userRole, setUserRole] = useState(role);

    console.log("userRole ", userRole);


    const handleOnChange = (e) =>{
        setUserRole(e.target.value);
    }

    const updateUserRole = async () => {
      const toastID = toast.loading("Loading....");
      try {
        const response = await fetch(SummaryApi.updateUser.url, {
          method: SummaryApi.updateUser.method,
          credentials: "include",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            userId,
            role: userRole
          })
        });

        const responsedata = await response.json();
        console.log("response data after update", responsedata);

        if (responsedata.success) {
          callFn();
          onClose();
          toast.success(responsedata.message || "Role updated successfully");
        } 
        else {
          toast.error(responsedata.message || "Failed to update role");
        }
      } catch (error) {
        toast.error("Something went wrong while updating the role.");
      }finally{
        toast.dismiss(toastID)
      }
    };

  return (
    <div className='fixed top-0 bottom-0 left-0 w-full h-full z-10 flex justify-center items-center bg-slate-200 bg-opacity-50'>
       <div className='bg-white shadow-md p-4 w-full max-w-sm '>
          
          <button className='block ml-auto ' onClick={onClose}>
            <IoMdClose/>
          </button>
          
          <div className="pb-4 text-lg font-medium">Change User Role</div>

          <p>Name : {name}</p>
          <p>Email : {email}</p>
          <div className='flex items-center justify-between my-4'>
            <p>Role</p>
            <select className='border px-4 py-1 ' value={userRole} onChange={handleOnChange}>
                {
                    Object.values(ROLE).map(e=>{
                        return(
                            <option value={e} key={e}>
                            {e}
                            </option>
                        )
                    })
                }
            </select>
          </div>

          <button className='w-fit ml-24 py-1 px-3  bg-red-500 text-white hover:bg-red-600 z-10 rounded-full text-center' onClick={updateUserRole}>
            Change Role
          </button>
       </div>
    </div>
  )
}

export default ChangeUserRoles
