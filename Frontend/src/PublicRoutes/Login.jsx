import { useState } from 'react'
import '../css/login.css'
import { Link, useNavigate } from 'react-router-dom'


function Login()
{

const [user,setUser]=useState({})
const navigate=useNavigate();


function handleSubmit(e)
{
    e.preventDefault()
    const email='abc123@gmail.com'
    const pass='abc123'
    if(user.email===email && user.password===pass)
    {
            window.localStorage.setItem('token','usertoken')
            navigate('/')
    }
    else{
        alert("Invalid UserName or Password")
    }
}

function handleChange(e)
{
    setUser({...user,[e.target.name]:e.target.value})
}



    return(
        <>
<form className="login-form" onSubmit={handleSubmit}>
    <h2>Login</h2>

    <label>Email</label>
    <input type="email" name="email" placeholder="Enter email" required onChange={handleChange} />

    <label>Password</label>
    <input type="password" name="password" placeholder="Enter password" required onChange={handleChange}/>

    <button type="submit">Login</button>

    <p>Create New account? <Link to="/registration">Registration</Link></p>

</form>
        </>
    )
}

export default Login