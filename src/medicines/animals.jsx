import a1 from "../assest/animals/a1.jpg"
import a2 from "../assest/animals/a2.jpg"
import a3 from "../assest/animals/a3.jpg"
import a4 from "../assest/animals/a4.jpg"
import i1 from "../assest/animals/i1.jpg"
import i2 from "../assest/animals/i2.jpg"
import i3 from "../assest/animals/i3.jpg"
import i4 from "../assest/animals/i4.jpg"

const Animal = () => {
 
   
const herbal = [
    {src:a1,alt:"a1"},{src:a2,alt:"a2"}, {src:a3,alt:"a3"},{src:a4,alt:"a4"},
    {src:i1,alt:"i1"},{src:i2,alt:"i2"},{src:i3,alt:"i3"},{src:i4,alt:"i4"}
    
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

export default Animal