import toast from "react-hot-toast";
import SummaryApi from "../../config/api";
import { setUserDetails } from "../../slice/userSlice";


export const signUp = (credentials) => {
    const toastId = toast.loading("Loading....")
  return async () => {
    try {
      const response = await fetch(SummaryApi.signUp.url, {
        method: SummaryApi.signUp.method,
        credentials: "include",
        headers: {
          'Content-Type': 'application/json', // ✅ Required
        },
        body: JSON.stringify(credentials),
      });

    //   console.log("form data", credentials);

      const data = await response.json();
      console.log("SIGNUP API RESPONSE", data);
      return data;
    } catch (error) {
      return { success: false, error: error.message };
    }finally{
        toast.dismiss(toastId);
    }
  };
};





// Thunk action
export const login = (credentials) => {
  const toastId = toast.loading("Loading....");
  return async (dispatch) => {
    try {
      const res = await fetch(SummaryApi.Login.url, {
        method: SummaryApi.Login.method,
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(credentials),
      });

      const data = await res.json();

    //   console.log("data",data);

      dispatch(setUserDetails(data.user));

      return data;
    } catch (error) {
      return { success: false, error: error.message };
    }finally{
        toast.dismiss(toastId);
    }
  };
};


// logout.js
export const logout = () => {
    const toastId = toast.loading("Loading....");
  return async (dispatch) => {
    try {
      const response = await fetch(SummaryApi.Logout.url, {
        credentials: "include",
        method: SummaryApi.Logout.method,
      });

      const data = await response.json();
      console.log("LOGOUT API RESPONSE", data);

      return data;
    } catch (error) {
      console.error("LOGOUT API ERROR", error);
      return { success: false, error: error.message };
    }finally{
        toast.dismiss(toastId);
    }
  };
};
