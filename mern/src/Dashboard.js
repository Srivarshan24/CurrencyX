import React from "react";
import ProductList from "./ProductList";
import Paper from '@mui/material/Paper';


function Dashboard({ products, loading }) {
    return (
       

        <div>
            <Paper elevation={24} style={{width:'400px',Align:"center",padding:'30',marginLeft:"500px",textAlign:"center",marginTop:"50px"}}> 
                <h1>Product Dashboard</h1>
            </Paper>
            {loading ? <p>Loading products...</p> : <ProductList products={products} />}
        </div>
      
    );
}

export default Dashboard;