import { useEffect, useState } from "react";
import { IoMdArrowRoundBack } from "react-icons/io";
import { FaCreditCard, FaMoneyCheckAlt } from "react-icons/fa";
import { SiRazorpay, SiStrapi, SiUpwork } from "react-icons/si";
import { FaAccusoft } from "react-icons/fa6";
import SummaryApi from "../../config/api";
import { useSelector, useDispatch } from "react-redux";
import { setPayment } from "../../slice/checkout";
import dispayConvertCurrency from "../../helpers/converCurrency";
import { useNavigate } from "react-router-dom";
import {loadStripe} from '@stripe/stripe-js'

const paymentMethods = [
  { id: "card", name: "Credit/Debit Card", icon: <FaCreditCard />, details: "Enter card details" },
  { id: "upi", name: "UPI", icon: <SiUpwork />, details: "Enter UPI ID" },
  { id: "netbanking", name: "Net Banking", icon: <FaAccusoft />, details: "Select your bank" },
  { id: "razorpay", name: "Razorpay", icon: <SiRazorpay />, details: "Pay using Razorpay" },
  { id: "stripe", name: "Stripe", icon: <SiStrapi />, details: "Pay using Stripe" },
  { id: "cod", name: "Cash On Delivery", icon: <FaMoneyCheckAlt />, details: "" }
];

const Payment = () => {
  const [selectedMethod, setSelectedMethod] = useState("card");
  const data = useSelector((state) => state.checkout.cart);
  const dispatch = useDispatch();
  const navigate = useNavigate()


  const onContinue = async () => {
  try {
    dispatch(setPayment(selectedMethod));

      const stripePromise = await loadStripe(process.env.REACT_APP_PUBLIC_KEY)

       const response = await fetch(SummaryApi.paymentOreder.url, {
        method: SummaryApi.paymentOreder.method,
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ cartItems: data }),
      });

       const responseData = await response.json()
       console.log("responseData",responseData)
       if(responseData?.data?.id){
           stripePromise.redirectToCheckout({sessionId:responseData?.data?.id})
       }else{
        console.log(responseData.message)
       }
        
      } catch (err) {
        console.error("Payment Error:", err);
        // alert("Something went wrong while processing payment");
      }
    };


  const totalQty = data.reduce((previousValue, currentValue) => previousValue + currentValue.quantity,0);
  const totalPrice = data.reduce((prev, curr) => prev + curr?.quantity * curr?.productId?.sellingPrice,0);
  const plateformFee = 3;
  const total_Amout = totalPrice+plateformFee;

  const totalPriceDisplay = dispayConvertCurrency(totalPrice);
  const totalAmountDisplay = dispayConvertCurrency(total_Amout);
  const platformFeeDisplay = dispayConvertCurrency(plateformFee)
  
  // useEffect(()=>{
  //   fetchData();
  // },[])

return (
  <div className="max-w-xl mx-auto bg-white p-6 shadow-lg rounded-lg">
    <button
      onClick={() => navigate("/checkout/summary")}
      className="mb-4 flex items-center gap-2 text-gray-700"
    >
      <IoMdArrowRoundBack /> Back
    </button>

    <h2 className="text-2xl font-semibold mb-6">Select Payment Method</h2>

    <div className="flex flex-col md:flex-row gap-6 max-w-4xl mx-auto p-4 bg-white rounded-lg shadow">
      
      {/* Payment Methods Section */}
      <div className="flex-1 ">
        <div className="flex flex-col gap-4">
          {paymentMethods.map((method) => (
            <label
              key={method.id}
              className={`flex items-center gap-3 border rounded-lg p-3 cursor-pointer ${
                selectedMethod === method.id ? "border-blue-600 shadow" : "border-gray-200"
              }`}
            >
              <input
                type="radio"
                name="payment"
                checked={selectedMethod === method.id}
                onChange={() => setSelectedMethod(method.id)}
                className="mr-2"
              />
              <span className="text-xl">{method.icon}</span>
              <span className="flex-1 text-lg font-medium">{method.name}</span>
            </label>
          ))}
        </div>

        {/* Dynamic details form */}
        <div className="mt-4">
          {selectedMethod === "card" && (
            <div className="flex flex-col gap-2">
              <input type="text" placeholder="Card Number" className="border p-2 rounded" />
              <input type="text" placeholder="Expiry MM/YY" className="border p-2 rounded" />
              <input type="text" placeholder="CVV" className="border p-2 rounded" />
            </div>
          )}
          {selectedMethod === "upi" && (
            <input type="text" placeholder="Enter UPI ID" className="border p-2 rounded w-full" />
          )}
          {selectedMethod === "netbanking" && (
            <select className="border p-2 rounded w-full">
              <option>Select Bank</option>
              <option>HDFC Bank</option>
              <option>ICICI Bank</option>
              <option>SBI</option>
            </select>
          )}
        </div>
      </div>

      {/* Divider for desktop */}
      <div className="hidden md:block w-px bg-gray-300"></div>

      {/* Order Summary Section */}
      <div className="flex-1 md:h-64 bg-blue-100 rounded-lg  flex flex-col justify-between">
        <div className="flex flex-col gap-3 p-4">
          <h2 className="text-lg font-semibold">Order Summary</h2>

          <div className="flex">
            <p>Items</p>
            <p className="ml-auto">{totalQty}</p>
          </div>

          <div className="flex">
            <p>Price</p>
            <p className="ml-auto">{totalPriceDisplay}</p>
          </div>

          <div className="flex">
            <p>Platform Fee</p>
            <p className="ml-auto">{platformFeeDisplay}</p>
          </div>

          <div className="border-t border-gray-600 w-full"></div>

          <div className="flex text-black font-bold">
            <p>Total Amount</p>
            <p className="ml-auto">{totalAmountDisplay}</p>
          </div>
        </div>

        <button
          className="mt-5 w-full bg-blue-600 text-white py-1 rounded-lg text-lg hover:bg-blue-700"
          onClick={()=>onContinue()}
          // Consider disabling this button during payment API call
        >
          Pay {totalAmountDisplay}
        </button>
      </div>
    </div>
  </div>
);
};

export default Payment;
