import { useState } from 'react'


function RevisionuseState() {
  const [count, setCount] = useState(0) //number
  const [name,setName]=useState("Honoto")//string
  const[color,setColor]=useState(["blue","yellow","green"])//array
  const[student,setStudent]=useState({name:"abc",age:12,email:"abc@gmail.com"})
  const[user,setUser]=useState({
    name:"Honoto",
    address:{city:"Delhi"}
  })
  const [isActive,setIsActive]=useState(false) // toggle rendering is conditional
  const [age,setAge]=useState(null)

console.log(user.address.city)
  return (
    <>
      <section id="center">
        
        <button
          className="counter"
          onClick={() => {
            setCount((prev) => prev + 1)
            setName("Test1234")
            //standard way 
            setColor((prev)=>[...prev,"pink"]) // spread opertor >> copy , add the new color
            // setColor((prev)=>prev.push("green")) // directly mutuate  not allwoed
            // color.push()
            // setIsActive(true) // direct change
            setIsActive((prev)=>!prev) // toggle >> using the initial value
            setAge((prev)=>prev+10)
            console.log((student))
            // Normal Object >> Copy & Update
            setStudent((prev)=>({...prev,role:"admin"}))
            // Nested Objects
            setUser((prev)=>({
              ...prev,
              address:{
                ...prev.address,
                PostalCode:"4567789"
              }
            }))
          }}
          
        >
          Count is {count}

        </button>
        <p>
          number is {count}<br/><br/>
          name is {name}<br/><br/>
          color is {color.join(" , ")}<br/><br/>
          student is {JSON.stringify(student)}<br/><br/>
          User Details is {JSON.stringify(user)}<br/><br/>
          {/* only for true >> conditional rendering*/}
          {isActive && <span style={{backgroundColor:"green"}}>Active is Loaded</span> }<br/><br/>
          {/* true /false  ternary operetor >> conditional rendering*/}
          {
            isActive?
           <> <span style={{backgroundColor:"green"}}>Active is Loaded</span><br/><br/></>
            :
            <><span style={{backgroundColor:"red"}}>Active is Not Lodaded - Reload</span><br/><br/></>
          }

          age is {age}<br/><br/>
        </p>
        </section>
    </>
  )
}

export default RevisionuseState