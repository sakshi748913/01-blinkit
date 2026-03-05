import React, { useState } from 'react'
import Productmini from './Productmini'


const Product = () => {

  const [data, setData] = useState([
    {
     
      name: "Amul Masti Pouch Curd",
      weight: "390 g",
      price: 35,
      time: "9 MINS",
      image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/da/cms-assets/cms/product/3af56c86-9a93-4d0c-a8d5-cf38493e4120.png"
    },
    {
      
      name: "Amul Gold Full Cream Milk",
      weight: "500 ml",
      price: 32,
      time: "7 MINS",
      image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/da/cms-assets/cms/product/5734b087-3ad9-485f-bbe2-52079cd9e35d.png"
    },
    {
      
      name: "Amul Butter Test is Best",
      weight: "100 g",
      price: 55,
      time: "12 MINS",
     image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/da/cms-assets/cms/product/613787ac-f983-4cfb-b534-e219c8d47b39.png"
    },
    {
     
      name: "Amul Fresh Paneer Good Quality",
      weight: "200 g",
      price: 85,
      time: "10 MINS",
      image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/da/cms-assets/cms/product/e7023096-622d-4e2e-9c2c-a7689262c36f.png"
    },
    {
     
      name: "The Oven Classics Atta / Wheat Bread",
      weight: "250 g",
      price: 65,
      time: "15 MINS",
      image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/da/cms-assets/cms/product/5809737b-81af-44f4-8bf6-efbecba57082.png"
    },
    {
      
      name: "Yolkers Classic White Eggs (6 pieces)",
      weight: "6 pcs",
      price: 65,
      time: "15 MINS",
      image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/da/cms-assets/cms/product/43831b4b-a5a5-4e21-a1de-0afec28dd648.png"
    }
    
  ])

  return (
    
    
      <div className='w-full h-full flex mt-2 flex-wrap gap-10 '>
        {data.map((val) => (
          <Productmini  data={val} />
        ))}
      </div>

   
    
  )
}

export default Product


 export const Product2 = () => {
  const [data1, setData1] = useState([
     {
   
    name: "Perfect Rolled Cones (Natural) - Bongchie",
    weight: "3 pcs",
    price: 45,
    time: "10 MINS",
    image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/da/cms-assets/cms/product/rc-upload-1772169697746-841.png"
  },
  {
    
    name: "Thins Pre-Rolled Rolling Paper - LIT",
    weight: "1 pack",
    price: 25,
    time: "10 MINS",
    image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/da/cms-assets/cms/product/8d385b40-e78b-434a-962d-50ba667891bf.png"
  },
  {
    
    name: "Ultimate Rolling Paper with Filter Tips",
    weight: "32 pcs",
    price: 90,
    time: "10 MINS",
    image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/da/cms-assets/cms/product/0f8ebd88-7b67-4542-bda1-87f8182d767d.png"
  },
  {
    
    name: "Brown Ripper Rolling Paper 32 Leaves ",
    weight: "32 pcs",
    price: 120,
    time: "10 MINS",
   image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/da/cms-assets/cms/product/500d636d-e59e-4835-a0e5-3d8e7ad26d3b.png"
  },
  {
    
    name: "Brown Rolling Paper Cones - Stash Pro",
    weight: "6 pcs",
    price: 90,
    time: "10 MINS",
    image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/da/cms-assets/cms/product/e9adf1c2-104e-4a39-a51f-c19a7db68e55.png"
  },
  {
    
    name: "Perfect Ultra Thin Pre Rolled Cones ",
    weight: "6 pcs",
    price: 90,
    time: "10 MINS",
    image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/da/cms-assets/cms/product/4b1a2707-8fe8-4c5d-99c9-753c41372656.png"
  }
      
    ])
  return (
    <div>
    <div className=' flex  justify-between mt-8'>
  <h1 className='text-[1.6rem] font-bold'>Rolling paper & tobacco</h1>
  <h3 className='text-[1.4rem] text-green-600 '>see all</h3>
  </div>
    <div className='flex'>
      <div className='w-full h-full flex mt-2 flex-wrap gap-10'>
        {data1.map((val) => (
          <Productmini  data={val} />
        ))}
      </div>

    </div>
    </div>
    
  )
}

 

export const Product3 = () => {
 const [data2, setData] = useState([
     {
       
       name: "Kab's Jackpot Cheese Balls",
       weight: "90 g",
       price: 35,
       time: "9 MINS",
       image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/da/cms-assets/cms/product/rc-upload-1771553348655-665.png"
     },
     {
      
       name: "Protein Chef Baked Coated Peanuts",
       weight: "50 g",
       price: 32,
       time: "7 MINS",
       image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/da/cms-assets/cms/product/3eae3870-eb2a-43eb-ad30-967d17f7d691.png"
     },
     {
      
       name: "Beanly Dark Chocolate Spread ",
       weight: "30 g",
       price: 55,
       time: "12 MINS",
       image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/da/cms-assets/cms/product/rc-upload-1771780767527-1900.png"
     },
     {
      
       name: "Moi Soi White Rice Paper (22cm)",
       weight: "20 g",
       price: 85,
       time: "10 MINS",
       image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/da/cms-assets/cms/product/e6154435-bbb6-45bb-963d-728dbef78b74.png"
     },
     {
      
       name: "Protein Chef Baked Bikaneri Bhujia (No",
       weight: "50 g",
       price: 65,
       time: "15 MINS",
       image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/da/cms-assets/cms/product/c9db4298-29bf-4536-b5f3-06dadbd50130.png"
     },
     {
     
       name: "Sweet Chilli With Lime & Basil Potato Chips",
       weight: "50 g",
       price: 65,
       time: "15 MINS",
       image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/da/cms-assets/cms/product/7fd180d0-3f2f-4ad9-a214-4ef81de2aba7.png"
     }
     
   ])
  return (
    <div>
      <div className=' flex  justify-between mt-8'>
  <h1 className='text-[1.6rem] font-bold'>Snacks & Munchies</h1>
  <h3 className='text-[1.4rem] text-green-600 '>see all</h3>
  </div>
    <div className='flex'>
      <div className='w-full h-full flex mt-2 flex-wrap gap-10'>
        {data2.map((val) => (
          <Productmini   data={val} />
        ))}
      </div>

    </div>
    </div>
    
  )
}

 

export const Product4 = () => {
 const [data3, setData] = useState([
     {
       
       name: "Coca-Cola Diet Coke Soft Drink",
       weight: "390 g",
       price: 35,
       time: "9 MINS",
       image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/da/cms-assets/cms/product/rc-upload-1770356946958-165.png"
     },
     {
       
       name: "Bisleri Packaged Water",
       weight: "500 ml",
       price: 32,
       time: "7 MINS",
       image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/da/cms-assets/cms/product/52e0560a-de7b-4d27-b57a-c6bcf22945ec.png"
     },
     {
       
       name: "Amul Masti Spiced Salted Buttermilk",
       weight: "100 g",
       price: 55,
       time: "12 MINS",
       image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/da/cms-assets/cms/product/76a28c0d-0821-40a3-9e5f-8f073ddc5694.png"
     },
     {
      
       name: "Sprite Lime Flavored Soft Drink",
       weight: "750 g",
       price: 85,
       time: "10 MINS",
       image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/da/cms-assets/cms/product/rc-upload-1770356946958-647.png"
     },
     {
       
       name: "Coca-Cola Soft Drink (750 ml) - Pack of 4",
       weight: "250 g",
       price: 65,
       time: "15 MINS",
       image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/da/cms-assets/cms/product/4345ef56-6124-4bcb-af9e-c9c2286a34fe.png"
     },
     {
       
       name: "Ice Cubes by Dras Ice Mind Freshing",
       weight: "250 g",
       price: 65,
       time: "15 MINS",
       image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/da/cms-assets/cms/product/50e71b2f-e11f-4f53-88bb-9bf22756e13c.png"
     }
     
   ])
  return (
    <div>
      <div className=' flex  justify-between mt-8'>
  <h1 className='text-[1.6rem] font-bold'>Cold Drinks & Juices</h1>
  <h3 className='text-[1.4rem] text-green-600 '>see all</h3>
  </div>
    <div className='flex'>
      <div className='w-full h-full flex mt-2 flex-wrap gap-10'>
        {data3.map((val) => (
          <Productmini  data={val} />
        ))}
      </div>

    </div>
    </div>
    
  )
}

 

export const Product5 = () => {
 const [data4, setData] = useState([
     {
       
       name: "Parle Poppins Candy For Sweetness",
       weight: "30 g",
       price: 35,
       time: "9 MINS",
       image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/da/cms-assets/cms/product/7420f5a7-bd7b-4c2b-929f-d6034bb254a0.png"
     },
     {
      
       name: "Chupa Chups Sour Bites Mixed Fruit ",
       weight: "50 ml",
       price: 32,
       time: "7 MINS",
       image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/da/cms-assets/cms/product/12822984-7022-44ea-9975-61892ee10652.png"
     },
     {
       
       name: "Happydent Wave Sugarfree Mint ",
       weight: "100 g",
       price: 55,
       time: "12 MINS",
       image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/da/cms-assets/cms/product/4f10d180-8987-4870-9c5a-04635e58005b.png"
     },
     {
       
       name: "Happydent Sugar Free Wave Fruit Flavour",
       weight: "20 g",
       price: 85,
       time: "10 MINS",
       image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/da/cms-assets/cms/product/ae644472-f6cc-47b6-bd58-c823defcccf1.png"
     },
     {
       
       name: "Kopiko Cappuccino Candy - Family Pack",
       weight: "25 g",
       price: 65,
       time: "15 MINS",
       image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/da/cms-assets/cms/product/498246b3-ac58-4001-8b0f-4498d01bfd2d.png"
     },
     {
       name: "Orbit Spearmint Flavour Sugar Free ",
       weight: "50 g",
       price: 65,
       time: "15 MINS",
       image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/da/cms-assets/cms/product/add344f7-5485-459c-ba5e-cf2f65136c46.png"
     }
     
   ])
  return (
    <div>
      <div className=' flex  justify-between mt-8'>
  <h1 className='text-[1.6rem] font-bold'>Candies & Gums</h1>
  <h3 className='text-[1.4rem] text-green-600 '>see all</h3>
  </div>
    <div className='flex'>
      <div className='w-full h-full flex mt-2 flex-wrap gap-10'>
        {data4.map((val) => (
          <Productmini  data={val} />
        ))}
      </div>

    </div>
    </div>
    
  )
}

 

