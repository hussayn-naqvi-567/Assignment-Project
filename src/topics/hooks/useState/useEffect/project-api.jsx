import React, { useEffect, useState } from 'react'
import Wholedata from './wholedata';
import { Header } from './header';
import { Footer } from './footer';

const url = "https://www.course-api.com/react-store-products"
function Projectapi() {
    const [chairs, setchairs] = useState([]);
    const [search, setSearch] = useState("")
    async function Apifetching() {
        const res = await fetch(url);
        const data = await res.json();
        console.log(data)
        setchairs(data)
    }
        useEffect (()=>{
            
            Apifetching();
        },[])
         const filtered = chairs.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
);
        
  return (
    <div>
        < Header/>
      <div className='flex flex-col text-center my-10 bg-cyan-50 pt-5'>
       <h1 className='text-3xl font-serif p-3'>HOME ESSENCE</h1>
      <input className='flex text-center px-12 py-2 w-64 m-auto font-serif border-1  rounded-3xl' type="text" placeholder='Search Here' value={search} onChange={(e)=> setSearch(e.target.value)} />
      </div>
      <main className="flex flex-wrap justify-center gap-11 bg-cyan-50 pt-5 pb-8">

        {filtered.map((merichairs)=>{
            return (
                < Wholedata {...merichairs}/>
           
    )
}
)
}
</main>
<Footer/>
    </div>
  )
}

export default Projectapi
