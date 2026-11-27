
import  {React, useState } from 'react'

function Exam() {
 
       const [value,setValue]=useState({
            Username:"",
            password:""
        })
        const [error,setError]=useState({
            UsernameError:"",
            passwordError:""
        })
            
        
        function change(event){
            setValue({
                ...value,
                [event.target.Username]:event.target.value
            })
        }
        function handleSubmit(event){
            event.preventDefault();
            if(value.Username==""){
                setError({
                    ...error,
                    UsernameError:"field is required"
                })
            }
        }
     return (
      <div style={{
        maxWidth: "350px",
        margin: "auto",
        textAlign: "center"
      }}>
        <h2 >Login</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="Name"
            placeholder="Enter Username"
            Username="Username"
            onChange={change}
            style={inputStyle}
          />

          <br /><br />

          <input
            type="Password"
            placeholder="Enter password"
            Username="Password"
            onChange={change}
            style={inputStyle}
          />

          <br /><br />
          <span style={{color:"red"}}>{error.UsernameError}</span><br/>

          <button type='submit' style={buttonStyle}>
            Login
          </button>
        </form>
      </div>
  );
}

const inputStyle = {
  width: "75%",
  padding: "10px",
  borderRadius: "10px"
};

const buttonStyle = {
  backgroundColor: "green",
  color: "white",
  padding: "10px 25px",
  borderRadius: "20px",
  cursor: "pointer"
};

export default Exam

//https://dummyjson.com/c/e2d7-5698-4370-df7
