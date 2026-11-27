import { useState } from "react";
import Paper from '@mui/material/Paper';
import Button from '@mui/material/Button';
function StudentCard({ student }) {
  const { name, age, skills, address } = student;
  const [showDetails, setShowDetails] = useState(false);
  


  return (
    
    
    <div >
       <Paper style={{width:'400px',Align:"center",padding:'10',marginLeft:"500px"}}>

      <h3>{name}</h3>
      <Button variant="contained" style={{marginLeft:"119px",marginBottom:"10px"}}onClick={() => setShowDetails(!showDetails)}
      >
        {showDetails ? "Hide Details" : "Show Details"}
      </Button>
      {showDetails && (
        <div>
          <p><h4>Age:</h4> {age}</p>
          <p><h4>Address:</h4> {address}, {address}</p>
          <div>
            <h4>Skills:</h4>
            <ul>
              {skills.map((skill, index) => (
                <li key={index}>{skill}</li>
            
              ))}
            </ul>
          </div>
        </div>
      )}
      </Paper> 
    </div>
      
  );
}

export default StudentCard;
