import React, { useState } from 'react'

function Counter() {
//Syntax for State
const[count,setCount]=useState(0);

//Increment Function
// const increment = () =>{
//     setCount(count + 1)
// }

// //Decrement Function
// const decrement = () =>{
//     if(count>0){
//     setCount(count - 1)
//     }
// }
  return (
    <div>
      {/* <h1>Count: {count} </h1> */}
      <button onClick={()=> setCount(count + 1)}>Increment</button>
      <form>
        <input type='number'value={count}/>
      </form>
      <button onClick={()=>{if(count>0){setCount(count - 1)}}}>Decrement</button>
    </div>
  )
}

export default Counter
