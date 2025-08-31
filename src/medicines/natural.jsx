import h1 from "../assest/h1.png"
import h2 from "../assest/h2.png"
import h3 from "../assest/h3.png"
import h4 from "../assest/h4.jpg"
import h5 from "../assest/h5.webp"
import h6 from "../assest/h6.jpg"
import h7 from "../assest/h7.jpg"
import h8 from "../assest/h8.jpg"

const Natural = () => {
 
   
const herbal = [
    {src:h1,alt:"h1"},{src:h2,alt:"h2"}, {src:h3,alt:"h3"},{src:h4,alt:"h4"},
    {src:h5,alt:"h5"},{src:h6,alt:"h6"},{src:h7,alt:"h7"},{src:h8,alt:"h8"}
    
  ]
  return (
    <div>
      <div className="grid grid-cols-4 mx-10 border-t-2 pt-10  border-green-500 border-opacity-70 gap-28 my-20 justify-center">
      
          {herbal.map((medicine,index)=>{
           return(
             <div key={index}>
              <img src={medicine.src} alt={medicine.alt}  className="w-[200px] shadow-md shadow-black p-4 h-[250px] object-cover"/>
            </div>
           )
          })}
       
      </div>

      <div>

      </div>
    </div>
   
  )
}

export default Natural