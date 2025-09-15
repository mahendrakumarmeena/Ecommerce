import React, { useContext, useState } from 'react';
import loginIcons from '../assest/signin.gif';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import { Link, useNavigate } from 'react-router-dom';
import { login } from '../service/Opretions/user';
import { useDispatch } from 'react-redux';
import toast from 'react-hot-toast';
import { UserContext } from '../context';

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [data, setData] = useState({ email: "", password: "" });
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const {fetchUserDetails} = useContext(UserContext);

  const handleOnChange = (e) => {
    const { name, value } = e.target;
    setData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const HandleOnSubmit = async (e) => {
  e.preventDefault();

  const result = await dispatch(login(data)); 
  console.log("result", result);

  if(result.success){
    navigate("/");
    toast.success(result.message);
    fetchUserDetails();
  }else{
    toast.error(result.message || result.error);
  }
};



  return (
    <section id="login">
      <div className="mx-auto container p-4 flex items-center justify-between">
        <div className="bg-white p-5 w-full mx-auto max-w-sm">
          <div className="w-20 h-20 mx-auto overflow-hidden rounded-full">
            <img src={loginIcons} alt="login icons" />
          </div>

          <form className="pt-6 flex flex-col gap-2" onSubmit={HandleOnSubmit}>
            <div className="grid">
              <label>Email:</label>
              <div className="bg-slate-100">
                <input
                  type="email"
                  placeholder="Enter email..."
                  name="email"
                  value={data.email}
                  onChange={handleOnChange}
                  required
                  className="w-full p-2 h-full outline-none bg-transparent"
                />
              </div>
            </div>

            <div className="grid mt-3">
              <label>Password:</label>
              <div className="bg-slate-100 p-2 flex items-center">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={data.password}
                  onChange={handleOnChange}
                  placeholder="Enter password..."
                  required
                  className="w-full h-full outline-none bg-transparent"
                />
                <div
                  className="cursor-pointer text-xl"
                  onClick={() => setShowPassword((prev) => !prev)}
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </div>
              </div>
              <Link
                to="/forgot-password"
                className="black w-fit ml-auto hover:underline hover:text-red-600"
              >
                Forgot password?
              </Link>
            </div>

            <button
              type="submit"
              className="bg-red-600 hover:bg-red-700 text-white w-full px-6 mt-4 py-2 max-w-[150px] text-xl rounded-full hover:scale-110 transition-all mx-auto block"
            >
              Login
            </button>
          </form>

          <p className="my-5">
            Don’t have an account?{" "}
            <Link to="/signup" className="hover:text-red-600 hover:underline">
              Sign Up
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
};

export default Login;
