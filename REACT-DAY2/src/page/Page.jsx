 import React from 'react'
 import {useState} from 'react'
 import { useNavigate } from 'react-router-dom'
 import Image from './Image.jsx'
 import Tshirt from '/src/assets/T-shirt-img2.webp'
 import Tshirt2 from'/src/assets/T-shirt-img.webp'
 import Tshirt3 from'/src/assets/T-shirt-img3.webp'
 import saree1 from'/src/assets/saree-img1.webp'
 import saree2 from'/src/assets/saree-img2.webp'
 import halfsaree1 from '/src/assets/halfsaree-img1.webp'
 import halfsaree2 from '/src/assets/halfsaree-img2.webp'
 import baby1 from '/src/assets/baby-img1.webp'
 import baby2 from '/src/assets/baby-img2.webp'
 import baby3 from '/src/assets/baby-img3.webp'
 import phant1 from '/src/assets/phant-img1.webp'
 
 
 
 function Page() 
 {
      const navigate = useNavigate();
        
      
      function navigateTo(path)
      {
           navigate(path);
           console.log(path);
      }
      
      return (
        <div>
              <div
                   style = {{
                        backgroundColor:'bisque', 
                        display: 'inline-block' , 
                        width: '1520px' , 
                        height: '100px',
                    }}>
                    <input placeholder='searchbar'
                           style={{
                                   height:'40px',
                                   width:'500px',
                                   textAlign:'center',
                                   fontWeight:'600',
                                   fontSize: '16px',   
                                   borderRadius: '10px',
                                   border: '1px solid gray',
                                   marginTop:'30px',
                                   marginLeft:'300px',
                                   display: 'inline-block',
                            }}
                     />
   
                            
                   <button
                       style={{
                                 height: '50px',
                                 width: '100px',
                                 marginRight: '0px',
                                 borderRadius: '8px',
                                 backgroundColor: 'white',
                                 fontWeight: '600',
                                 cursor: 'pointer',
                                 marginLeft: '400px',
                       }}
                     onClick={()=>navigateTo('/Card')}
                   >
                     CART
                   </button> 
                </div>
           <Image name="Men Colorblock Round Neck Pure Cotton White, Black, Orange T-Shirt" price=" ₹ 242" image={Tshirt} />
           <Image name="Men Striped, Solid High Neck Pure Cotton Black T-Shirt" price=" ₹ 272" image={Tshirt2}/>
           <Image name="Men Printed Round Neck Polyester Multicolor T-Shirt" price=" ₹224" image={ Tshirt3}/>
           <Image name="Woven Kanjivaram Art Silk Saree  (Yellow, Green)" price=" ₹ 688" image={ saree1}/>
           <Image name="Woven, Self Design Kanjivaram Silk Blend, Pure Silk Saree  (Green, Brown)" price=" ₹430" image={ saree2}/>
           <Image name="Self Design Semi Stitched Lehenga Choli  (Beige)" price=" ₹838" image={ halfsaree1}/>
           <Image name="Embellished Semi Stitched Lehenga Choli  (Pink)" price=" ₹720" image={ halfsaree2}/>
           <Image name="Baby Girls Calf Length Casual Dress  (Pink, Short Sleeve)" price=" ₹260" image={ baby1}/>
           <Image name="Baby Girls Midi/Knee Length Casual Dress  (Multicolor, Sleeveless)" price=" ₹339" image={ baby2}/>
           <Image name="Barbie Baby Girls Midi/Knee Length Party Dress  (Purple, Sleeveless)" price=" ₹500" image={ baby3}/>
           <Image name="Pack of 2 Men Slim Fit Black, Blue Lycra Blend Trousers" price="₹ 492" image={ phant1}/> 
   
        </div>
   )
 }

export default Page