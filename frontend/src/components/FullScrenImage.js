import { CgClose } from "react-icons/cg"

const FullScrenImage = ({imageUrl, onClose}) => {

  return (
    <div className="fixed justify-center items-center">
         <div className="bg-white shadow-lg rounded max-h-5xl mx-auto p-4">

            <div className='w-fit ml-auto text-2xl hover:text-red-600 cursor-pointer' onClick={onClose}>
               <CgClose />
            </div>
            
            <div className='flex justify-center items-center p-5 ml-28 max-w-[70%] max-h-[80vh]'>
                <img src={imageUrl?.url} className='w-full h-full items-center'/>
            </div>
         </div>
    </div>
  )
}

export default FullScrenImage
