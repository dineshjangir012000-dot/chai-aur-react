import React, { useState } from "react"

function App() {
  const [color, setColor] = useState("olive ")

  return (
    <>
      <div className="w-full h-screen duration-200"
      style={{backgroundColor : color}}
      >
        <div className="w-full fixed flex flex-wrap justify-center bottom-14 insert-x-0 px-2">
          <div className="flex flex-wrap justify-center px-3 py-2 gap-3 shadow-lg bg-white rounded-3xl">
            <button
            onClick={() => setColor("red")}
            className="outline-none px-4 py-1 rounded-4xl text-white shadow-sm"
            style={{backgroundColor : "red"}}
            >Red</button>
            <button
            onClick={() => setColor("green")}
            className="outline-none px-4 py-1 rounded-4xl text-white shadow-sm"
            style={{backgroundColor : "Green"}}
            >Green</button>
            <button
            onClick={() => setColor("yellow")}
            className="outline-none px-4 py-1 rounded-4xl text-black shadow-sm"
            style={{backgroundColor : "yellow"}}
            >Yellow</button>
            <button
            onClick={() => setColor("purple")}
            className="outline-none px-4 py-1 rounded-4xl text-white shadow-sm"
            style={{backgroundColor : "purple"}}
            >Purple</button>
            <button
            onClick={() => setColor("pink")}
            className="outline-none px-4 py-1 rounded-4xl text-white shadow-sm"
            style={{backgroundColor : "pink"}}
            >Pink</button>
            <button
            onClick={() => setColor("black")}
            className="outline-none px-4 py-1 rounded-4xl text-white shadow-sm"
            style={{backgroundColor : "black"}}
            >Black</button>
            <button
            onClick={() => setColor("blue")}
            className="outline-none px-4 py-1 rounded-4xl text-white shadow-sm"
            style={{backgroundColor : "blue"}}
            >Blue</button>
          </div>
        </div>
      </div>
    </>
  )
}

export default App
