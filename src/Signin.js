import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

function Signin() {
    const history = useNavigate()
    const [input,setInput] = useState({
        email:"",
        password:""
    })

    const handleChange =(e)=>{
        const{name,value} =e.target
        setInput((prev)=>({
            ...prev,
            [name]:value
        }))
    }

    const onSubmit = async(e)=>{
        e.preventDefault();
        
        await axios.post('http://localhost:8000/api/v1/signin',input)
        .then((response)=>{
            if(response.data.others.email===input.email){
                alert("User LoggedIN")
                setInput({
                    email:'',
                    username:'',
                    password:''
                })
                history('/')
            }
        })
        .catch((err)=>{
            console.log(err)
        })
    }
  return (
    <div>
        <div>
            <label>
                Email
            </label>
            <input placeholder='Email'
            name='email'
            value={setInput.email}
            onChange={handleChange}
            /><br></br>
            <label>
                Password
            </label>
            <input placeholder='Password'
            name='password'
            value={setInput.password}
            type='password'
            onChange={handleChange}
            /><br></br>
            <button onClick={onSubmit}>Login</button>
            <h3>If not registered yet click <Link to='/signup'>SignUp</Link></h3>
        </div>
    </div>
  )
}

export default Signin