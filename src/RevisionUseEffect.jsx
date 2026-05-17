import React from 'react'
import {useState, useEffect} from 'react'

function RevisionUseEffect() {
    const [photos,setPhotos]=useState({})
    const [users,setUsers]=useState({})
    const [userId,setUserId]=useState(1)

    useEffect(()=>{
        jsonPlaceholderPhotos()
    },[userId])
    useEffect(()=>{
        jsonPlaceholderUsers()
    },[userId])

    async function jsonPlaceholderPhotos(){
        const res=await fetch(`https://jsonplaceholder.typicode.com/photos/${userId}`)
        const data=await res.json()
        setPhotos(data)
    }
    async function jsonPlaceholderUsers(){
        const res=await fetch(`https://jsonplaceholder.typicode.com/users/${userId}`)
        const data=await res.json()
        setUsers(data)
    }
    return (
        <>
            <input 
            type="number"
            min={1}
            max={10}
            placeholder='Enter your ID Here...'
            className='w-[40%] pl-4 pr-3 py-2 bg-gray-400 text-lg text-white rounded-full border-none focus:outline-none'
            onChange={(e)=>setUserId(Number(e.target.value))}
            />
            <div className='text-2xl'>Photos Title:  <span className='italic text-orange-300 text-3xl'>"{photos.title}"</span></div>
            <div className='text-2xl'>Users Email: <span className='italic text-green-300 text-3xl'>{users.email}</span></div>
        </>
    )
}

export default RevisionUseEffect