import { IoMdInformationCircleOutline } from "react-icons/io";

export default function PlatformFee({ converCurrency, plateformFee }) {
  return (
    <div className="flex gap-2 w-[70%] items-center">
      <p>Platform Fee</p>

      <div className="relative group">
        <IoMdInformationCircleOutline
          size={18}
          className="text-slate-600 cursor-pointer"
        />
        {/* Tooltip */}
        <div className="absolute  -translate-x-1/2 lg:mt-2 h-36 w-96 p-4 text-md text-slate-600 border-1 shadow-md bg-white rounded-md opacity-0 group-hover:opacity-100 lg:group-hover:translate-y-0 group-hover:translate-y-10 transition-all duration-200 z-10">
            <p>plateform Fee</p>
            <div className="flex items-center justify-center gap-6 pt-4"> 
                <p>
                    A non-refundable fee is charged to help keep the platform running
                    smoothly and support app improvements.
                </p>
                <p>{converCurrency(plateformFee)}</p>
            </div>
        </div>
      </div>
    </div>
  );
}
