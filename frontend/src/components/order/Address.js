import { useEffect, useState } from "react";
import { IoMdArrowRoundBack } from "react-icons/io";
import { useNavigate } from "react-router-dom";
import { CgClose } from "react-icons/cg";
import { FaLocationCrosshairs } from "react-icons/fa6";
import { BiSolidPhoneCall } from "react-icons/bi";
import { IoLocation } from "react-icons/io5";
import SummaryApi from "../../config/api";
import toast from "react-hot-toast";
import AddressList from "./AddressList ";

const Address = () => {
  const navigate = useNavigate();
  const [showForm, setShowForm] = useState(false);
  const [Addresses, setAddresses] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    contact_number: "",
    building_name: "",
    colony: "",
    pin_code: "",
    city: "",
    state: "",
    nearBy: "",
  });

  console.log(Addresses)

  const handleOnChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const fetchAddress = async () => {
    try {
      const response = await fetch(SummaryApi.getAddress.url, {
        method: SummaryApi.getAddress.method || "GET",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
      });

      const responseData = await response.json();

      if(responseData.success){
        setAddresses(responseData.data || []);
      }else{
        toast.error(responseData.message || 'Faild to fetch address')
      }
      
    } catch (error) {
      toast.error(error.message || "Something went wrong");
    }
  };

  const handleEdit = (e) =>{

  }


  const handleOnSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(SummaryApi.addNewAddress.url, {
        method: SummaryApi.addNewAddress.method,
        credentials: "include",
        headers: {
          "content-type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const responseData = await response.json();

      if (response.ok && responseData.success) {
        toast.success("Address saved successfully");
        setShowForm(false);
        fetchAddress();
        // navigate("/checkout/payment");
      } else {
        toast.error(responseData.message || "Failed to save address");
      }
    } catch (error) {
      // console.error(error);
      toast.error("Something went wrong");
    }
  };

  

  useEffect(()=>{
    fetchAddress();
  },[]);

  return (
    <div className="relative md:ml-32 lg:ml-80 md:w-[70%] lg:w-[50%]  mx-auto p-4">
      {/* Back Button */}
      <div className="flex ml-10 items-center gap-4 mb-6">
        <button
          onClick={() => navigate("/checkout/cart")}
          className="px-4 py-2 flex items-center gap-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700"
        >
          <IoMdArrowRoundBack className="text-lg" /> Back
        </button>
      </div>

      <div className="ml-10">
        {/* Header */}
        <div className="flex justify-between items-center mb-4">
          <h3 className="md:text-xl text-base font-semibold">
            Select Delivery Address
          </h3>
          <button
            onClick={() => setShowForm(true)}
            className="text-pink-700 font-bold uppercase text-sm md:text-lg hover:underline"
          >
            + Add New Address
          </button>
        </div>

        {/* Continue Button / Address List */}
        {/* <div className="flex flex-col gap-4 mt-6 relative">
          {
              Addresses.length > 0 ? (
                Addresses.map((address, index) => (
                  <div
                    key={address._id || index}
                    className="flex flex-col justify-between w-full p-4 h-64 bg-gray-200 rounded-lg shadow"
                  >
                    <div className="flex flex-col gap-1">
                      <button
                        onClick={() => handleEdit(address)} // function to edit this address
                        className="absolute top-2 right-2 text-purple-500 uppercase text-sm md:text-base font-semibold hover:underline"
                      >
                        Edit
                      </button>

                      <p className="font-semibold">{address.name}</p>
                      <p>
                        {address.building_name}, {address.colony}
                        {address.nearBy ? `, ${address.nearBy}` : ""}, {address.city},{" "}
                        {address.state}
                      </p>
                      <p>Pincode: {address.pin_code}</p>
                      <p>Contact: {address.contact_number}</p>
                    </div>

                    <button
                      onClick={() => navigate("/checkout/payment")}
                      className="mt-4 px-6 py-2 bg-purple-800 text-white rounded-lg font-bold hover:bg-purple-900"
                    >
                      Continue to Payment
                    </button>
                  </div>
                ))
              ) : (
                <p className="text-gray-500">No addresses found. Please add a new address.</p>
              )
            }
        </div> */}
        <AddressList Addresses={Addresses}/>

      </div>

      {/* Overlay + Drawer */}
      {showForm && (
        <div className="fixed inset-0 z-50">
          {/* Background */}
          <div
            className="absolute inset-0 bg-black bg-opacity-50"
            onClick={() => setShowForm(false)}
          ></div>

          {/* Desktop (right side slide) */}
          <div className="hidden md:block absolute top-0 right-0 h-full lg:w-[40%] md:w-[60%] bg-white shadow-lg transform transition-transform duration-300">
            <div className="p-4">
              <div className="flex items-center justify-between mt-2">
                <h2 className="text-meduim text-gray-700 font-semibold mb-4 uppercase">
                  Add New Address
                </h2>
                <button
                  onClick={() => setShowForm(false)}
                  className="mb-2 px-4 py-2 rounded-lg font-bold text-2xl"
                >
                  <CgClose className="text-2xl font-bold" />
                </button>
              </div>

              <p className="border border-gray-400 mt-2"></p>

              <div className=" mt-6 flex items-center justify-between font-semibold">
                <h2 className="flex gap-1 items-center justify-between text-xl">
                  <BiSolidPhoneCall className=" text-blue-500 text-2xl " />{" "}
                  Contact Details
                </h2>
                <p className="font-bold items-center text-violet-600 border gap-2 h-9 rounded-md border-purple-700 flex p-2">
                  <FaLocationCrosshairs className="" />
                  Use My Location
                </p>
              </div>

              <form
                className="pt-6 flex flex-col gap-2"
                onSubmit={handleOnSubmit}
              >
                <div className="mb-1">
                  <input
                    type="text"
                    placeholder="Full Name"
                    name="name"
                    value={formData.name}
                    required
                    onChange={handleOnChange}
                    className="w-full p-2 font-semibold outline-none bg-transparent"
                  />
                  <p className="border-b border-gray-300 mt-1"></p>
                </div>

                <div className="mt-4">
                  <input
                    type="tel"
                    placeholder="Contact Number"
                    name="contact_number"
                    value={formData.contact_number}
                    required
                    onChange={handleOnChange}
                    className="w-full p-2 font-semibold outline-none bg-transparent"
                  />
                  <p className="border-b border-gray-300"></p>
                </div>

                <h1 className="flex gap-2 items-center text-xl font-semibold mt-4">
                  <IoLocation className="text-blue-400 text-xl" />
                  Address
                </h1>

                <div className="mt-4">
                  <input
                    type="text"
                    placeholder="House no./Building name"
                    name="building_name"
                    value={formData.building_name}
                    required
                    onChange={handleOnChange}
                    className="w-full p-2 font-semibold outline-none bg-transparent"
                  />
                  <p className="border-b border-gray-300"></p>
                </div>

                <div className="mt-4">
                  <input
                    type="text"
                    placeholder="Road name/ Area/ Colony"
                    name="colony"
                    value={formData.colony}
                    required
                    onChange={handleOnChange}
                    className="w-full p-2 font-semibold outline-none bg-transparent"
                  />
                  <p className="border-b border-gray-300"></p>
                </div>

                <div className="mt-4">
                  <input
                    type="text"
                    placeholder="Pincode"
                    name="pin_code"
                    value={formData.pin_code}
                    required
                    onChange={handleOnChange}
                    className="w-full p-2 font-semibold outline-none bg-transparent"
                  />
                  <p className="border-b border-gray-300"></p>
                </div>

                <div className="mt-4 flex items-center gap-4">
                  <div>
                    <input
                      type="text"
                      placeholder="City"
                      name="city"
                      value={formData.city}
                      required
                      onChange={handleOnChange}
                      className="w-full p-2 font-semibold outline-none bg-transparent"
                    />
                    <p className="border-b border-gray-300"></p>
                  </div>

                  <div>
                    <input
                      type="text"
                      placeholder="State"
                      name="state"
                      value={formData.state}
                      required
                      onChange={handleOnChange}
                      className="w-full p-2 font-semibold outline-none bg-transparent"
                    />
                    <p className="border-b border-gray-300"></p>
                  </div>
                </div>

                <div className="mt-6">
                  <input
                    type="text"
                    placeholder="Nearby Famous Place/Shop/School, etc. (optional)"
                    name="nearBy"
                    value={formData.nearBy}
                    onChange={handleOnChange}
                    className="w-full p-2 font-semibold outline-none bg-transparent"
                  />
                  <p className="border-b border-gray-300"></p>
                </div>

                <p className="border-b lg:mt-24 md:20 border-gray-300 bottom-0"></p>
                <button className="flex items-center mt-3 justify-center rounded-lg bg-purple-600 text-white h-11 text-lg font-bold">
                  Save Address and Continue
                </button>
              </form>
            </div>
          </div>

          {/* Mobile (bottom slide up) */}
          <div className="md:hidden absolute bottom-0 left-0 w-full bg-white rounded-t-2xl shadow-lg transform transition-transform duration-300">
            <div className="p-4">
              <h2 className="text-lg font-bold mb-auto">Add New Address</h2>

              <button
                onClick={() => setShowForm(false)}
                className="mt-4 px-4 py-2 bg-gray-600 text-white rounded-lg"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Address;
