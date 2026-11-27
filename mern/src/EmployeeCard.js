import Paper from '@mui/material/Paper';
import EmployeeSkills from "./EmployeeSkills";
import Badge from '@mui/material/Badge';
import MailIcon from '@mui/icons-material/Mail';
function EmployeeCard({ employee }) {
  return (
    <div>
    <Paper elevation={24} style={{width:'400px',Align:"center",padding:'30',marginLeft:"500px",textAlign:"center",marginTop:"50px"}}> 
      <Badge badgeContent={4} color="primary">
        <MailIcon />
      </Badge> 
      <h2>Employee Details</h2>
      <p>Name: {employee.name}</p>
      <p>Role: {employee.role}</p>
      <p>Salary: ₹{employee.salary}</p>

      <EmployeeSkills skills={employee.skills} />
    </Paper>
    </div>
  );
}

export default EmployeeCard;