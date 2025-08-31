import All from "../medicines/all"
import Natural from "../medicines/natural"
import Animal from "../medicines/animals"
function Services() {
    return (
        <div>
            <div className="flex justify-evenly text-lg my-10">
              <p className=" bg-green-700 px-5 rounded-xl text-white cursor-pointer shadow-sm shadow-gray-600 p-2">All types of medicines</p>
              <p className="bg-green-700 px-5 rounded-xl text-white cursor-pointer shadow-sm shadow-gray-600 p-2">Natural Medicines</p>
              <p className="bg-green-700 px-5 rounded-xl text-white cursor-pointer shadow-sm shadow-gray-600 p-2">Animal Medicines</p>
            </div>

            <div>
                <All/>
                <Natural/>
                <Animal/>
            </div>
        </div>
    )
}

export default Services