import Button from '@mui/material/Button';
function EmployeeSkills({ skills }) {
  return (
    <div>
      <h3>Skills</h3>
      
      {skills.map((skill, index) => (
        <p key={index}>{skill}</p>
      ))}
    </div>
  );
}

export default EmployeeSkills;
