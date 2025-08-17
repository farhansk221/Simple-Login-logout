import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'



function Signup() {
    const history = useNavigate()
    const [input, setInput] = useState({
        email: "",
        username: "",
        password: ""
    })

    function onhandleChange(e) {
        const { name, value } = e.target;
        setInput((prev) => ({
            ...prev,
            [name]: value
        }))
    }

    const  onSubmit = async(e)=> {
        e.preventDefault();
        await axios.post('http://localhost:8000/api/v1/signup',input)
        .then((response)=>{
            if(response.data.message==="User Created"){
                alert("User Created")
                setInput({
                    email:'',
                    username:'',
                    password:''
                })
                history('/signin')

            }else{
                alert("User already Existed")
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
                    Email:
                </label>
                <input placeholder='Email'
                    type='email'
                    name='email'
                    value={setInput.email}
                    onChange={onhandleChange}

                /><br></br>
                <label>
                    Username:
                </label>
                <input placeholder='username' onChange={onhandleChange}
                    type='username'
                    name='username'
                    value={setInput.username}
                /><br></br>
                <label>
                    Password:
                </label>
                <input placeholder='Password' onChange={onhandleChange}
                    type='password'
                    name='password'
                    value={setInput.password}
                /><br></br>
                <button onClick={onSubmit}>Register</button>
                <h3>If already registered click <Link to='/signin'>SignIn</Link></h3>
            </div>
        </div>
    )
}

export default Signup