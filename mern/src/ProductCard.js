import Button from '@mui/material/Button';
import Paper from '@mui/material/Paper';
import Rating from '@mui/material/Rating';
function ProductCard({ product }) {
  return (
    <div>
    <Paper elevation={24} style={{width:'400px',Align:"center",padding:'30',marginLeft:"500px",textAlign:"center",marginTop:"50px"}}> 
      <img src={product.image} alt={product.title} width="100" />
      <h3>{product.title}</h3>
      <p>Price: ${product.price}</p>
  
     <Rating name="half-rating-read" defaultValue={2.5} precision={0.5} readOnly /><br></br><br></br>
     <Button variant="contained">BUY</Button>
       </Paper>

      
    </div>
  );
}

export default ProductCard;