import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { setSelectedAddress } from "../../slice/checkout";

const AddressList = ({ Addresses }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const selectedAddress = useSelector((state) => state?.checkout?.selectedAddress);

  const handleSelect = (address) => {
     dispatch(setSelectedAddress(address)); // store whole object
  };

  const handleEdit = (address) => {
    console.log("Edit address", address);
    // navigate("/edit-address") or open edit modal
  };

  return (
    <div className="flex flex-col gap-4 mt-6 relative">
      {Addresses.length > 0 ? (
        Addresses.map((address, index) => {
          const isSelected = selectedAddress?._id === address._id;

          return (
            <div
              key={address._id || index}
              className={`flex flex-col justify-between w-full p-4 h-64 rounded-lg shadow transition-colors ${
                isSelected
                  ? "bg-purple-100 border-2 border-purple-600"
                  : "bg-gray-200"
              }`}
            >
              <div className="flex flex-col gap-1 relative">
                {/* Show Edit button only if selected */}
                {isSelected && (
                  <button
                    onClick={() => handleEdit(address)}
                    className="absolute top-2 right-2 text-purple-500 uppercase text-sm md:text-base font-semibold hover:underline"
                  >
                    Edit
                  </button>
                )}

                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={isSelected}
                    onChange={() => handleSelect(address)}
                    className="w-4 h-4 accent-purple-600"
                  />
                  <span className="font-semibold">{address.name}</span>
                </label>

                <p>
                  {address.building_name}, {address.colony}
                  {address.nearBy ? `, ${address.nearBy}` : ""}, {address.city},{" "}
                  {address.state}
                </p>
                <p>Pincode: {address.pin_code}</p>
                <p>Contact: {address.contact_number}</p>
              </div>

              <button
                onClick={() => navigate("/checkout/summary")}
                disabled={!isSelected} // only allow if selected
                className={`mt-4 px-6 py-2 rounded-lg font-bold transition-colors ${
                  isSelected
                    ? "bg-purple-800 text-white hover:bg-purple-900"
                    : "bg-gray-400 text-gray-700 cursor-not-allowed"
                }`}
              >
                Delivery to this address
              </button>
            </div>
          );
        })
      ) : (
        <p className="text-gray-500">
          No addresses found. Please add a new address.
        </p>
      )}
    </div>
  );
};

export default AddressList;
