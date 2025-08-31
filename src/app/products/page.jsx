import React from 'react'
import Image from 'next/image'

export default async function products() {
     async function getProd() {
        const req =await fetch("https://ecommerce.routemisr.com/api/v1/products")
        if (!req.ok) {
            throw new Error("errror");
            
        }

        let data = await req.json()
        console.log(data);
        
        return data.data
    }

 const result = await getProd()

    
  

   
  return (
<div className="products">
{result.map((prod)=><div key={prod._id} >
    <Image src={prod.imageCover} alt={prod.title}  width={200}
      height={200}/>
     
</div>)}
</div>
   
  )
}