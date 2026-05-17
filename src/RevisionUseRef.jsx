import React, { useRef, useEffect, useState } from 'react'

function RevisionUseRef() {
    const inputRef=useRef()

    useEffect(()=>{
        inputRef.current.focus()
    },[])

    const intervalRef=useRef(null)
    const [count, setCount]=useState(0)

    const startTimer=()=>{
        console.log("start timer");
        if(!intervalRef.current){
            intervalRef.current=setInterval(()=>{
                setCount((prev)=>prev+1);
            },1000)
        }
    }
    const stopTimer=()=>{
        console.log("stop timer");
        clearInterval(intervalRef.current)
        intervalRef.current=null
    }

    const videoRef=useRef(null)
    const playVideo=()=>{
        videoRef.current.play()
        console.log("play video");
    }
    const pauseVideo=()=>{
        videoRef.current.pause()
        console.log("pause video");
    }

    return (
        <>
            <input type="text" 
            className='counter'
            ref={inputRef}
            placeholder='Enter your Name'
            />
            <h3>Timer:{count}</h3>
            <button onClick={startTimer}>start</button>
            <button onClick={stopTimer}>stop</button>
            <video controls
            style={{
                width: "300px",
                height: "200px",
                objectFit: "cover"
            }}
            ref={videoRef}
            >
                <source src='/123.mp4' type='video/mp4'/>
            </video>
            <button 
            className='font-bold bg-green-500 w-[10%] px-3 py-2 rounded-full cursor-pointer hover:scale-90 transition-all duration-100 ease-in-out'
            onClick={playVideo}>play</button>
            <button 
            className='font-bold bg-red-500 w-[10%] px-3 py-2 rounded-full cursor-pointer hover:scale-90 transition-all duration-100 ease-in-out'
            onClick={pauseVideo}>pause</button>
        </>
    )
}
export default RevisionUseRef