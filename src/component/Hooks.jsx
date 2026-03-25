
// import React, { useState } from 'react'

// const Hooks = () => {
//     const[bg ,setcolor] = useState('')
//         let red = ()=>{
//             setcolor("red")
//         }

//         let green = ()=>{
//              setcolor("green")
//         }
//         let blue =()=>{
//             setcolor("blue")
//         }
      
    

//  return (
//     <div>
//         <p style={{backgroundColor:{}}}>my fav color in {bg}</p>
//         <button style={{backgroundColor:"red"} }onClick={red}>red</button>
//         <button style={{backgroundColor:"green"}} onClick={green}>green</button>
//         <button style={{backgroundColor:"blue"}} onClick={blue}>blue</button>
        
//     </div>
//   )
//   }
// export default Hooks



import React, { useState } from 'react'

const Hooks = () => {
  const [bg, setColor] = useState('white')

  const colors = ["red", "green", "blue", "yellow", "black"]

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      
      <p 
        style={{ 
          backgroundColor: bg,
          color: bg === "black" ? "white" : "black",
          padding: "20px",
          fontSize: "20px"
        }}
      >
        My fav color is {bg}
      </p>

      {
        colors.map((color, index) => (
          <button
            key={index}
            onClick={() => setColor(color)}
            style={{
              backgroundColor: color,
              margin: "10px",
              padding: "10px 20px",
              border: "none",
              cursor: "pointer",
              color: color === "black" ? "white" : "black"
            }}
          >
            {color}
          </button>
        ))
      }

    </div>
  )
}

export default Hooks