import { useState } from "react"
import '../css/registration.css'
import { Link } from "react-router-dom"

function Registration()
{
    const [user,setUser]=useState({})

    function handleChange(e){
        setUser({...user,[e.target.name]:e.target.value})
    }

    function handleSubmit(e)
    {
        e.preventDefault()

        if(user.confirmPassword!==user.password)
        {
            alert("Passwoed and ConfirmPassword Does Not Match")
        }
        else{
            alert("Registration Successfully")
            console.log(user.password)
            console.log(user.confirmPassword)
        }
    }

    return(
     <>
    <form onSubmit={handleSubmit}>
    <h2>Create Account</h2>
    <p>Register to book your bus tickets</p>

    <div className="form-group">
        <label>Full Name</label>
        <input type="text" name="name" placeholder="Enter full name" required onChange={handleChange}/>
    </div>

    <div className="form-group">
        <label>Email Address</label>
        <input type="email" name="email" placeholder="Enter email" required onChange={handleChange}/>
    </div>

    <div className="form-group">
        <label>Mobile Number</label>
        <input type="tel" name="mobile" placeholder="Enter 10 digit mobile number"
               pattern="[0-9]{10}" required onChange={handleChange}/>
    </div>

    <div className="form-group">
        <label>Date of Birth</label>
        <input type="date" name="dob" required onChange={handleChange}/>
    </div>

    <div className="form-group">
        <label>Gender</label>
        <select name="gender" required onChange={handleChange}>
            <option value="">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
        </select>
    </div>

    <div className="form-group">
        <label>Password</label>
        <input type="password" name="password" placeholder="Create password" required onChange={handleChange}/>
    </div>

    <div className="form-group">
        <label>Confirm Password</label>
        <input type="password" name="confirmPassword" placeholder="Confirm password" required onChange={handleChange}/>
    </div>

    <button type="submit">Register</button>

    <p>Already have an account? <Link to="/login">Login</Link></p>
</form>
        
        </>
    )
}

export default Registration