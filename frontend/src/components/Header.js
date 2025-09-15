import React, { useContext, useState } from 'react';
import Logo from './Logo';
import { CiSearch } from "react-icons/ci";
import { FaRegCircleUser } from 'react-icons/fa6';
import { FaShoppingCart } from 'react-icons/fa';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../service/Opretions/user';
import { clearUserDetails } from '../slice/userSlice';
import toast from 'react-hot-toast';
import { UserContext } from '../context';

const Header = () => {
  const navigate = useNavigate();
  const user = useSelector((state) => state?.user?.user);
  const dispatch = useDispatch();
  const [display, menuDisplay] = useState(false);
  const context = useContext(UserContext);
  const searchInput = useLocation();
  const UrlSearch = new URLSearchParams(searchInput?.search)
  const seachqueary = UrlSearch.getAll("q");
  const [search, setSearch] = useState(seachqueary);

  const homePageHandler = ()=>{
    navigate('/');
  }


  const logoutHandler = async () => {
    const data = await dispatch(logout());
    if (data.success) {
      toast.success("Logout successfully");
      dispatch(clearUserDetails());
      navigate('/login');
    } else {
      toast.error(data.message);
    }
  };
 
  const handleSearch = async(e)=>{
      const {value} = e.target;
      setSearch(value)
       if(value)
       {
          navigate(`/search?q=${value}`)
       }else{
          navigate('/search')
       }
  }

  return (
    <header className='h-16 shadow-md bg-white fixed w-full z-40' >
      <div className='container mx-auto h-full flex items-center px-4 justify-between relative'>
        <div onClick={homePageHandler} className='cursor-pointer'>
          {/* <Logo /> */}
          <Link to="/" className="md:text-2xl font-bold">
              aapni<span className="text-blue-400  gradient-text ">Shop</span>
            </Link>
        </div>

        <div className='hidden lg:flex items-center w-full max-w-sm border rounded-full focus-within:shadow'>
          <input
            type='text'
            placeholder='Search products here...'
            onChange={handleSearch}
            value={search}
            className='w-full outline-none rounded-l-full px-2'
          />
          <div className='text-lg min-w-[50px] h-8 bg-red-600 flex items-center justify-center rounded-md text-white'>
            <CiSearch />
          </div>
        </div>

        <div className='flex gap-8 items-center'>

          <div className='relative'>
              {
                 user?._id && (
                  <div
                    className='md:text-3xl sm:text-xl cursor-pointer relative'
                    onClick={() => menuDisplay(prev => !prev)}
                  >
                      {
                        user?.profilePic ? (
                          <img
                            src={user?.profilePic}
                            className='md:w-10 md:h-10 w-8 h-8 rounded-full'
                            alt={user?.name}
                          />
                        ) : (
                          <FaRegCircleUser />
                        )
                      }
                  </div>
                 )
              }
              { 
                user?.role === "ADMIN" &&
                  <div>
                      { display && (
                          <div className='absolute right-0 top-12 bg-white border rounded shadow-lg p-2 ' >
                              <nav>
                              <Link
                                  to='/admin-panel/all-products'
                                  className='block whitespace-nowrap hover:bg-slate-100 p-2 rounded'
                              >
                                  Admin Panel
                              </Link>
                              </nav>
                          </div>
                      )}
                  </div>
              }
          </div>

          <Link to={'/checkout'} className='flex cursor-pointer text-3xl relative'>
            <FaShoppingCart />
            <div className='absolute text-white bg-red-600 h-5 w-5 rounded-full flex items-center justify-center -top-2 -right-3'>
               <p className='text-sm'>{context?.cartProductCount}</p>
            </div>
          </Link>


          <div>
            {user?._id ? (
              <button
                onClick={logoutHandler}
                className='px-3 py-1 text-white rounded-full bg-red-600 hover:bg-red-700 font-semibold'
              >
                Logout
              </button>
            ) : (
              <button
                onClick={() => navigate('/login')}
                className='px-3 py-1 text-white rounded-full bg-red-600 hover:bg-red-700 font-semibold'
              >
                Login
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
