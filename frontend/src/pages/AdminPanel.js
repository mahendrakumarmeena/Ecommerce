import React, { useEffect } from 'react'
import { FaRegCircleUser } from 'react-icons/fa6';
import { useSelector } from 'react-redux'
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { ROLE } from '../helpers/role';

const AdminPanel = () => {

    const {user} = useSelector((state)=> state.user);
    const navigate  = useNavigate();
    // console.log("user",user?.profilePic);

    useEffect(()=>{
       if(user?.role !== ROLE.ADMIN){
          navigate('/');
       }
    })

  return (
    <div className='min-h-[calc(100vh-120px)]  hidden md:flex'>
        <aside className='bg-white min-h-full w-full max-w-60 customShadow'>
            <div className='h-32 flex justify-center items-center flex-col'>
                <div className='text-5xl cursor-pointer relative flex justify-center'>
                    {
                        user?.profilePic ? (
                        <img src={user?.profilePic} className='w-20 h-20 rounded-full 'alt={user?.name}/>
                        ) : (
                        <FaRegCircleUser/>
                        )
                    }
                </div>
                <p className='capitalize text-lg font-semibold'>
                    {user?.name}
                </p>
                <p className='text-sm '>
                    {user?.role}
                </p>
            </div>

            {/* Navigation */}
            <div>
                <nav className='grid p-4'>
                    <NavLink
                        to="all-users"
                        className={({ isActive }) =>
                            `px-2 py-1 rounded hover:bg-slate-100 ${isActive ? 'bg-slate-200' : ''}`
                        }
                    >
                        All Users
                    </NavLink>
                    <NavLink
                        to="all-products"
                        className={({ isActive }) =>
                            `px-2 py-1 hover:bg-slate-100 ${isActive ? 'bg-slate-200' : ''}`
                        }
                    >
                        All Products
                    </NavLink>
                </nav>
            </div>

        </aside>

        <main className='h-full w-full p-2'>
           <Outlet/>
        </main>
    </div>
  )
}

export default AdminPanel
