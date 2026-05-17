import { useState, useEffect } from 'react'
import './App.css'
import RevisionUseEffect from './RevisionUseEffect'
import RevisionUseState from './RevisionUseState'
import RevisionUseRef from './RevisionUseRef'
import RevisionUseContext from './RevisionUseContext'

function App() {
  const [activeComponent, setActiveComponent] = useState("")

  return (
    <>
      <div className='flex flex-col items-center gap-4 bg-gray-700 h-screen'>
        <button 
        className='bg-green-500 text-white rounded-full p-2 h-[10%] w-[15%] cursor-pointer hover:scale-90 transition-all duration-200 ease-in-out hover:bg-green-400'
        onClick={()=>{
          setActiveComponent("useState")
        }}
        >useState</button>
        <button
        className='bg-orange-500 text-white rounded-full p-2 h-[10%] w-[15%] cursor-pointer hover:scale-90 transition-all duration-200 ease-in-out hover:bg-orange-400'
        onClick={()=>{
          setActiveComponent("useEffect")
        }}
        >useEffect</button>
        <button
        className='bg-gray-500 text-white rounded-full p-2 h-[10%] w-[15%] cursor-pointer hover:scale-90 transition-all duration-200 ease-in-out hover:bg-orange-400'
        onClick={()=>{
          setActiveComponent("useRef")
        }}
        >useRef</button>
        <button
        className='bg-blue-500 text-white rounded-full p-2 h-[10%] w-[15%] cursor-pointer hover:scale-90 transition-all duration-200 ease-in-out hover:bg-orange-400'
        onClick={()=>{
          setActiveComponent("useContext")
        }}
        >useContext</button>
          {activeComponent==="useState" && <RevisionUseState/>}
          {activeComponent==="useEffect" && <RevisionUseEffect/>}
          {activeComponent==="useRef" && <RevisionUseRef/>}
          {activeComponent==="useContext" && <RevisionUseContext/>}
      </div>
    </>
  )
}

export default App
