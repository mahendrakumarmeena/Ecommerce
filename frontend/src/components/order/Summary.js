import { useNavigate } from "react-router-dom";
import { IoMdArrowRoundBack, IoMdCheckmark } from "react-icons/io";
import SummaryApi from "../../config/api";
import { UserContext } from "../../context";
import { useContext, useEffect, useState } from "react";
import { MdDelete } from "react-icons/md";
import dispayConvertCurrency from "../../helpers/converCurrency";
import { ImInfo } from "react-icons/im";
import PlatformFee from "../PlatformFee";
import CalculateDiscount from "../../helpers/offer";
import { useDispatch, useSelector } from "react-redux";
import { setCart } from "../../slice/checkout";
import toast from "react-hot-toast";

const Summary = () => {
  const navigate = useNavigate();
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const { cartProductCount, fetchCountProduct } = useContext(UserContext);
  const loadingCart = new Array(cartProductCount).fill(null);
  const selectedAddress = useSelector((state) => state.checkout.selectedAddress);
  const dispatch = useDispatch();

  const fetchData = async () => {
    const toastId = toast.loading("Loading...");
    try {
      const response = await fetch(SummaryApi.viewCartProduct.url, {
        method: SummaryApi.viewCartProduct.method,
        credentials: "include",
        headers: { "content-type": "application/json" },
      });
      const responseData = await response.json();

      if (responseData.success) {
        setData(responseData.data);
        dispatch(setCart(responseData.data));
      }
    } finally {
      toast.dismiss(toastId);
    }
  };

  const increaseQty = async (id, qty) => {
    const response = await fetch(SummaryApi.updateCart.url, {
      method: SummaryApi.updateCart.method,
      credentials: "include",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify({ quantity: qty + 1, productId: id }),
    });

    const responseData = await response.json();
    if (responseData.success) fetchData();
  };

  const decreaseQty = async (id, qty) => {
    if (qty >= 2) {
      const response = await fetch(SummaryApi.updateCart.url, {
        method: SummaryApi.updateCart.method,
        credentials: "include",
        headers: {
          "content-type": "application/json",
        },
        body: JSON.stringify({ quantity: qty - 1, productId: id }),
      });

      const responseData = await response.json();
      if (responseData.success) fetchData();
    }
  };

  const removeItemFromCart = async (id) => {
    const response = await fetch(SummaryApi.RemoveItem.url, {
      method: SummaryApi.RemoveItem.method,
      credentials: "include",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify({ productId: id }),
    });

    const responseData = await response.json();
    if (responseData.success) {
      fetchData();
      fetchCountProduct();
    }
  };

  const totalQty = data.reduce(
    (previousValue, currentValue) => previousValue + currentValue.quantity,
    0
  );
  const Price = data.reduce(
    (prev, curr) => prev + curr?.quantity * curr?.productId?.price,
    0
  );
  const totalPrice = data.reduce(
    (prev, curr) => prev + curr?.quantity * curr?.productId?.sellingPrice,
    0
  );
  const Discount = Price - totalPrice;
  const plateformFee = 3;
  const saveMany = Discount;

  useEffect(() => {
    setLoading(true);
    fetchData();
    setLoading(false);
  }, []);

  return (
    <div className="container mx-auto px-4 py-6 flex flex-col md:flex-row gap-2">
      {/* LEFT SECTION */}
      <div className="flex  flex-col flex-1 gap-4 lg:ml-60 ">
        <div>
          <button
            onClick={() => navigate("/checkout/address")}
            className="flex items-center gap-2 px-3 py-1 bg-gray-600 text-white rounded-lg"
          >
            <IoMdArrowRoundBack /> Back
          </button>
          <h2 className="text-xl mt-2 font-semibold mb-4">Order Summary</h2>
        </div>

        {/* DELIVERY ADDRESS */}
        <div className="relative bg-white shadow-md p-4 rounded max-w-5xl">
          <p className="absolute top-2 right-2 uppercase text-purple-500 font-semibold border border-purple-400 px-2 py-0.5 rounded cursor-pointer">
            Edit
          </p>
          <div className="flex items-center gap-2 mb-2">
            <h1 className="text-lg font-semibold text-gray-500 uppercase">
              Delivery Address
            </h1>
            <IoMdCheckmark className="text-blue-500 text-xl font-bold" />
          </div>
          <div className="lg:flex items-center gap-2 text-sm text-gray-700">
            <p className="font-semibold">{selectedAddress.name}</p>
            <p>
              {selectedAddress.building_name}, {selectedAddress.colony},{" "}
              {selectedAddress.nearBy}, {selectedAddress.city},{" "}
              {selectedAddress.state} - {selectedAddress.pin_code}
            </p>
          </div>
          <p className="text-sm">{selectedAddress.contact_number}</p>
        </div>

        {/* CART ITEMS */}
        <div className="w-full max-w-5xl">
          {
          loading
            ? loadingCart.map((e, idx) => (
                <div
                  key={idx}
                  className="w-full bg-slate-200 my-2 h-32 border border-slate-100 animate-pulse rounded"
                ></div>
              ))
            : data.map((product) => (
                <div
                  key={product._id}
                  className="w-full shadow-md bg-white my-2 md:h-36 h-44 border border-slate-100 rounded grid grid-cols-[128px,1fr] gap-4"
                >
                  <div className="w-32 h-32 flex items-center justify-center p-2">
                    <img
                      src={product?.productId?.productImage[0].url}
                      className="w-full h-full object-scale-down mix-blend-multiply"
                      alt={product?.productId?.productName}
                    />
                  </div>

                  <div className="px-4 py-2 relative flex flex-col">
                    <button
                      onClick={() => removeItemFromCart(product?._id)}
                      className="absolute top-2 right-2 uppercase flex items-center gap-1 text-xs text-slate-500 font-medium hover:text-blue-600"
                    >
                      Remove <MdDelete />
                    </button>
                    <h2 className="text-lg font-semibold line-clamp-1">
                      {product?.productId?.productName}
                    </h2>
                    <p className="capitalize text-slate-500 text-sm">
                      {product?.productId?.category}
                    </p>
                    <div className="flex gap-2 items-center">
                      <p className="font-medium text-lg">
                        {dispayConvertCurrency(
                          product?.productId?.sellingPrice * product.quantity
                        )}
                      </p>
                      <p className="text-slate-500 line-through text-sm">
                        {dispayConvertCurrency(product?.productId?.price)}
                      </p>
                      <p className="text-green-600 text-sm">
                        <CalculateDiscount
                          SP={product?.productId?.sellingPrice}
                          P={product?.productId?.price}
                        />
                      </p>
                    </div>

                    {/* Quantity Controls */}
                    <div className="flex items-center gap-3 mt-2">
                      <button
                        className="p-1 border border-red-500 hover:bg-red-500 hover:text-white text-red-500 w-6 h-6 flex justify-center items-center rounded"
                        onClick={() =>
                          decreaseQty(product?._id, product?.quantity)
                        }
                      >
                        -
                      </button>
                      <span>{product?.quantity}</span>
                      <button
                        className="p-1 border border-red-500 text-red-500 hover:bg-red-500 hover:text-white w-6 h-6 flex justify-center items-center rounded"
                        onClick={() =>
                          increaseQty(product?._id, product?.quantity)
                        }
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
              ))}
        </div>
      </div>

      {/* RIGHT SECTION (Price Details) */}
      <div className="lg:w-[320px] w-full mt-24 mr-20">
        {
        loading ? (
          <div className="h-36 bg-slate-200 border border-slate-300 animate-pulse w-full flex items-center justify-center rounded">
            Loading...
          </div>
        ) : (
          <div className="shadow-md bg-white rounded p-4">
            <h2 className="text-lg text-slate-600 font-semibold border-b pb-2">
              PRICE DETAILS
            </h2>

            <div className="flex items-center justify-between mt-3">
              <p>Quantity</p>
              <p>{totalQty}</p>
            </div>

            <div className="flex items-center justify-between mt-3">
              <p>Price ({totalQty} item)</p>
              <p>{dispayConvertCurrency(Price)}</p>
            </div>

            <div className="flex items-center justify-between mt-3">
              <p>Discount</p>
              <p className="text-green-600">
                - {dispayConvertCurrency(Discount)}
              </p>
            </div>

            <div className="flex items-center justify-between mt-3">
              <div className="flex items-center gap-1">
                <p>Platform Fee</p>
                <ImInfo
                  onClick={() =>
                    PlatformFee({
                      dispayConvertCurrency,
                      plateformFee,
                    })
                  }
                  className="cursor-pointer"
                />
              </div>
              <p>{dispayConvertCurrency(plateformFee)}</p>
            </div>

            <div className="border-t-2 mt-4 border-dotted border-slate-300"></div>
            <div className="flex items-center justify-between text-lg mt-3 font-bold">
              <p>Total Price</p>
              <p>{dispayConvertCurrency(totalPrice + plateformFee)}</p>
            </div>

            <div className="border-t-2 mt-4 border-dotted border-slate-300"></div>
            <p className="mt-2 text-green-600 font-semibold text-center text-sm">
              You will save {dispayConvertCurrency(saveMany)} on this order
            </p>

            <button
              className="text-lg p-2 bg-blue-800 text-white mt-4 w-full font-medium rounded"
              onClick={() => navigate("/checkout/payment")}
            >
              Continue
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Summary;
