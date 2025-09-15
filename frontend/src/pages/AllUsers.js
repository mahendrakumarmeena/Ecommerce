import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import toast from 'react-hot-toast';
import SummaryApi from '../config/api';
import moment from "moment"
import { MdEdit } from 'react-icons/md';
import ChangeUserRoles from '../components/ChangeUserRoles';

const AllUsers = () => {
  const [allUsers, setAllUsers] = useState([]);
  const dispatch = useDispatch();
  const [openUpdateRole, setOpenUpdateRole] = useState(false);
  const [updateUserDetails, setUpdateUserDetails] = useState({
     email:"",
     name:"",
     role:"",
     _id:"",
  })
  

    const fetchUsers = async () =>{
        const toastId = toast.loading("Loading.....");
        try{
            const response = await fetch(SummaryApi.allUsers.url,{
                credentials:"include",
                method:SummaryApi.allUsers.method,
            })

            const data = await response.json();
            console.log("all user dara", data?.data);

            if(data.success){
                setAllUsers(data?.data);
            }
        }catch(error){
            toast.error(error.message || "Something went wrong");
        }
        finally{
            toast.dismiss(toastId);
        }
    }

  useEffect(() => {
    
    fetchUsers();
  }, []); 

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">All Users</h2>
        <table className="w-full userTable border">
          <thead>
            <tr className="bg-gray-200">
              <th className="border p-2">Sr.</th>
              <th className="border p-2">Name</th>
              <th className="border p-2">Email</th>
              <th className="border p-2">Role</th>
              <th className="border p-2">Created Date</th>
              <th className="border p-2">Action</th>
            </tr>
          </thead>
          <tbody>
            {allUsers.map((user, index) => (
              <tr key={user._id}>
                <td className="border p-2">{index+1}</td>
                <td className="border p-2">{user.name}</td>
                <td className="border p-2">{user.email}</td>
                <td className="border p-2">{user.role}</td>
                <td className="border p-2">{moment(user?.createdAt).format('LLLL')}</td>
                <td className="border p-2">
                    <button className='p-4 ml-8 cursor-pointer rounded-full text-xl text-center hover:bg-green-400 bg-slate-100' 
                         onClick={()=>{
                               setOpenUpdateRole(true)
                               setUpdateUserDetails(user)
                            }
                          } 
                    >
                        <MdEdit/>
                    </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {
            openUpdateRole && (
                  <ChangeUserRoles 
                      onClose={()=>setOpenUpdateRole(false)} 
                      name={updateUserDetails.name}
                      email={updateUserDetails.email}
                      role={updateUserDetails.role}
                      userId={updateUserDetails._id}
                      callFn={fetchUsers}
                  />
            )
        }
        
    </div>
  );
};

export default AllUsers;
