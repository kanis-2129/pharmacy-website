import cheson from "../assest/cheson.png"
import cold from "../assest/cold.jpg"
import l1 from "../assest/l1.jpg"
import l2 from "../assest/l2.jpg"
import c1 from "../assest/c1.png"
import c2 from "../assest/c2.jpg"
import c3 from "../assest/c3.jpg"
import c4 from "../assest/c4.jpg"
import r1 from "../assest/r1.jpg"
import r2 from "../assest/r2.jpg"
import r3 from "../assest/r3.jpg"
import r4 from "../assest/r4.jpg"


const All = () => {
  const common = [
    {src:cheson,alt:"cheson"},{src:cold,alt:"cold"}, {src:l1,alt:"l1"},{src:l2,alt:"l2"},
    {src:c1,alt:"c1"},{src:c2,alt:"c2"},{src:c3,alt:"c3"},{src:c4,alt:"c4"},
    {src:r1,alt:"r1"},{src:r2,alt:"r2"},{src:r3,alt:"r3"},{src:r4,alt:"r4"}
  ]
  return (
    <div>
      <div className="grid grid-cols-4 mx-10 gap-28 my-20 justify-center">
      
          {common.map((medicine,index)=>{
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

export default All