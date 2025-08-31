import banner from "../assest/banner.png"

function Home() {
    return (
        <div className="w-full relative">
            {/* Banner */}
            <img className="h-[500px] w-full object-cover" src={banner} alt="Medical Banner" />

            {/* Banner Text */}
            <div className="absolute top-20 left-5 w-1/3 text-center">
                <h1 className="text-green-900 text-5xl font-bold leading-snug">
                    We provide <span className="text-green-600">Medical</span> services you can
                    <span className="text-green-600"> Trust</span>
                </h1>
            </div>

            {/* Services */}
            <div className="absolute bottom-28 left-36  text-black text-lg font-serif cursor-pointer">
                <ul className="list-disc">
                    <li className="hover:text-gray-700  pt-3">All types of medicines</li>

                    <li className="hover:text-gray-700 pt-2">Home delivery</li>

                    <li className="hover:text-gray-700 pt-2">Natural Medicines</li>
                </ul>
            </div>

            <div><a className='bg-green-600 absolute bottom-10 left-40 text-white text-lg hover:bg-green-700 py-2 px-3 rounded-xl shadow-sm shadow-black' href="./contact.jsx">Contact Us</a></div>
          
        </div>
    )
}

export default Home
