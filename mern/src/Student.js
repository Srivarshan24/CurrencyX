import Paper from '@mui/material/Paper';
function Student({ student }) {
  return (
    <div>
      <Paper style={{width:'400px',Align:"center",padding:'30',marginLeft:"500px",textAlign:"center",}}>  
            <h2>Student Information</h2>
            <p>Name: {student.name}</p>
            <p>Department: {student.department}</p>
      </Paper>
    </div>
  );
}

export default Student; 