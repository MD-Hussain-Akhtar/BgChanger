import React, { useState } from 'react';

function App(){
  const[color,setColor]=useState("pink")
  return(
    <>
    <div style={{backgroundColor:color}} className="flex justify-center w-[100%] h-[1000px] bg-slate-600">
    <div className="">
  <div className="p-4 mt-4">
    <div  className="flex justify-center gap-3 bg-white w-[600px] p-4 rounded shadow">
      <div onClick={()=>setColor("red")} className="bg-red-500 shadow-2xl text-white px-4 py-2 rounded cursor-pointer">red</div>
      <div onClick={()=>setColor("yellow")}  className="bg-yellow-400 text-black px-4 py-2 rounded">yellow</div>
      <div onClick={()=>setColor("pink")} className="bg-pink-500 text-white px-4 py-2 rounded">pink</div>
      <div onClick={()=>setColor("green")} className="bg-green-500 text-white px-4 py-2 rounded">green</div>
      <div onClick={()=>setColor("lightblue")} className="bg-sky-400 text-white px-4 py-2 rounded">lightBlue</div>
    </div>
  </div>
</div>
</div>
    
    </>
  )
}

export default App;
