//import logo from './logo.svg';
import './App.css';
//import Header from './Header';
import ObjExample from './ObjExample';
//import Project from './Project';
//import Task from './Task';
//import Accordian from './Accordian.js';
import ModelBox from './ModelBox.js';
//import Objectdemo from './Objectdemo.js';
// import Project from './Project.js';

import Test from './Test.js'
import ErrorHandle from './ErrorHandle.js';
import TaskManager from './TaskManger.js';
import Product from './Product.js';
// import Home from './Home.js';
import { BrowserRouter,Routes,Route,Link}from 'react-router-dom';
import Admission from './Admission.js';
import Grtdata from './Grtdata.js';
import Accordian from "./Tasknew/Accordian_Task.js";
import Home from "./Tasknew/Home_Task.js";
import About from "./Tasknew/About_Task.js";
import Skills from "./Tasknew/Skills_task.js";
import Project from "./Tasknew/Project_Task.js";
import Contact from "./Tasknew/Contact.js";
import Login from "./Tasknew/Login_Task.js";
import Work from "./Work.js";
// import ReactDOM from 'react-dom/client';
import Pro from './Pro.js';
import LoginCard from './LoginCard';
import Card from './Card';
import ProjectFooter from './ProjectFooter';
import Exam from './Exam.js';
import Parent from './Parent.js';
import EmployeePage from "./EmployeePage";
import { useEffect, useState } from "react";
import axios from "axios";
import Dashboard from "./Dashboard.js";
import StudentList from './StudentList.js';

import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Paper from '@mui/material/Paper';
import HttpsIcon from '@mui/icons-material/Https';



import './App.css';
import Navbar from './Navbar';
import Title from './Title';
import AmountBox from './AmountBox';
import CurrencySelect from './CurrencySelect';
import ResultBox from './ResultBox';
// // const App = () => {
// //   return (
// //     <div style={{marginLeft:"450px",marginTop:"50px"}}>
// //       <Paper style={{width:'400px',Align:"center",padding:'10'}}>
// //           <form style={{textAlign:"center",gap:"30px",flexdirection:"column",width:'100',padding:'10px'}}>
// //             <Paper style={{width:'49px',Align:"center",padding:'10',marginLeft:"170px",borderRadius:"90px",marginTop:"30px",marginBottom:"23px"}}>           
// //                <HttpsIcon fontSize='large'/>
// //             </Paper>

// //             <TextField id="standard-basic" label="Username" variant="standard" helperText="username required"/><br></br><br></br>
// //             <TextField id="standard-basic" label="Password" variant="standard" helperText="password required"/><br></br>
// //             <div style={{marginTop:"30px",marginBottom:"29px"}}>
// //                 <Button variant='contained'>Sign Up</Button>
// //             </div>
// //            </form>
// //       </Paper>


// //     </div>
// //   )
// // }

// // export default App





// function App() {
//   const [Users, setUsers] = useState([]);
 

//   useEffect(() => {
//     axios
//       .get("https://jsonplaceholder.typicode.com/users")
//       .then((response) => {
//         setUsers(response.data);
//       })
//   }, []);
//   // const [products, setProducts] = useState([]);
//   // const [loading, setLoading] = useState(true);

//   // useEffect(() => {
//   //   axios
//   //     .get("https://fakestoreapi.com/products")
//   //     .then((response) => {
//   //       setProducts(response.data);
//   //     })
//   //     .catch((error) => {
//   //       console.log(error);
//   //     })
//   //     .finally(() => {
//   //       setLoading(false);
//   //     });
//   // }, []);
//   //  const student = {
//   //   name: "Arun",
//   //   Username: "Arun22",
//   //   Email:"Arun@gmail.com",
//   //   Address:"21/31 Ravi Street,Salem"
//   // };
//   //  const employee = {
//   //   name: "Priya",
//   //   role: "Frontend Developer",
//   //   salary: 30000,
   
//   //   skills: ["React", "JavaScript", "CSS"]
//   // };

// //  const [isLoggedIn, setIsLoggedIn] = useState(false);
// //   const [username, setUsername] = useState('');
// //   const [showLoginModal, setShowLoginModal] = useState(false);
  
// //   // 1. New Theme State (false = Light Mode, true = Dark Mode)
// //   const [isDarkMode, setIsDarkMode] = useState(false);

// //   const handleLoginSuccess = (user) => {
// //     setUsername(user);
// //     setIsLoggedIn(true);
// //     setShowLoginModal(false);
// //   };

// //   const handleLogout = () => {
// //     setIsLoggedIn(false);
// //     setUsername('');
// //   };
//   // const[data,setdata]=useState([])
//   // useEffect(()=>{
//   //   axios.get('http://localhost:5000/weather')
//   //   .then((res=>{
//   //     setdata(res.data);
//   //   }))
//   // },[])
//   // const productObj = [{
//   //   name: "Adidas",
//   //   price: "3000",
//   //   strikePrice: "5000",

//   // },
//   // {
//   //   name: "Puma",
//   //   price: "2500",
//   //   strikePrice: "3500",

//   // },
//   // {
//   //   name: "Nike",
//   //   price: "4000",
//   //   strikePrice: "6000",

//   // }]
//   // const productSOCK = [{
//   //   name: "Cotton SOCKS",
//   //   price: "3000",
//   //   strikePrice: "5000",

//   // },
//   // {
//   //   name: "LINEN",
//   //   price: "2500",
//   //   strikePrice: "3500",

//   // },
//   // {
//   //   name: "VELVET",
//   //   price: "4000",
//   //   strikePrice: "6000",

//   // }]
  

//   return (
//     <div>
//      <StudentList students={Users}/>
     
//    </div>
//  );
     
//     // <div className="dashboard-layout">
//     //   {/* Dynamic Header Navigation */}
//     //   <header className="top-navbar">
//     //     <div className="nav-brand">
//     //       <span className="brand-logo">💱</span>
//     //       <h1>RatePulse</h1>
//     //     </div>

//     //     <div className="nav-actions">
//     //       {isLoggedIn ? (
//     //         <div className="authenticated-user-zone">
//     //           <span className="welcome-greeting">
//     //             Hello, <strong className="user-highlight">{username}</strong> ✨
//     //           </span>
//     //           <button onClick={handleLogout} className="btn-logout">
//     //             Sign Out
//     //           </button>
//     //         </div>
//     //       ) : (
//     //         <button onClick={() => setShowLoginModal(true)} className="btn-login-trigger">
//     //           Account Login
//     //         </button>
//     //       )}
//     //     </div>
//     //   </header>

//     //   {/* Main Content Area - Converter stays active here */}
//     //   <main className="workspace-container">
//     //     <Card />
//     //   </main>

//     //   {/* Modal Dropdown Box for Login */}
//     //   {showLoginModal && (
//     //     <div className="modal-overlay" onClick={() => setShowLoginModal(false)}>
//     //       <div className="modal-window" onClick={(e) => e.stopPropagation()}>
//     //         <button className="modal-close" onClick={() => setShowLoginModal(false)}>&times;</button>
//     //         <LoginCard onLoginSuccess={handleLoginSuccess} />
//     //       </div>
//     //     </div>
//     //   )}

//     //   <ProjectFooter />
//     // </div>
    

//   //  <div className='head'>
//     // {/* <Product productObj={productObj} />
//     // <Product productObj={productSOCK} /> */}

//     //{/* <TaskManager/> */}
//     //{/* <ErrorHandle data={obj}/> */}
//   //   {/* <Test/> */}
//   //  {/* <Accordian/> */}
//   //  {/* <Project/> */}
//   //  {/* <Objectdemo/> */}
//   //  {/* <ModelBox/> */}
//   //  {/* <BrowserRouter>
//     //   <div>
//     //     <Accordian />

//     //     <Routes>
//     //       <Route path="/" element={<Home />} />
//     //       <Route path="/about" element={<About />} />
//     //       <Route path="/skills" element={<Skills />} />
//     //       <Route path="/projects" element={<Project />} />
//     //       <Route path="/contact" element={<Contact />} />
//     //       <Route path="/login" element={<Login />} />
//     //     </Routes>
//     //   </div>
//     // </BrowserRouter> */}
   
//     // {/* <Admission/> */}
//     // {/* <Home_Task/> */}
//     // {/* <Counter/> */}
//     // {/* <Grtdata/> */}
//     // {/* <Work/> */}
     
//   //   {/* <Exam/> */}
//   //  {/* </div> */}
//   //  {this my vscode}

// }

// export default App




// //get status -use for traking
// //get add .file name -file any change in add to git hub
// //get commit-m message-for local save
// //get branch - list of local branch 
// //get remote-v add url-to push and pull
// //get pull -






const defaultRates = {
  USD: 1,
  INR: 84.5,
  EUR: 0.92,
  GBP: 0.79,
  AUD: 1.52,
  CAD: 1.39,
  JPY: 154.0,
  AED: 3.67,
  SGD: 1.34
};

function App() {
  const [user, setUser] = useState('');
  const [darkMode, setDarkMode] = useState(false);
  const [amount, setAmount] = useState(1);
  const [fromCurrency, setFromCurrency] = useState('USD');
  const [toCurrency, setToCurrency] = useState('INR');
  const [rates, setRates] = useState(defaultRates);

  useEffect(() => {
    fetch(`https://exchangerate-api.com{fromCurrency}`)
      .then((res) => res.json())
      .then((data) => {
        if (data && data.rates) {
          setRates(data.rates);
        }
      })
      .catch((err) => console.log('Using default rates:', err));
  }, [fromCurrency]);

  const currencyList = Object.keys(rates);
  const rate = rates[toCurrency] || 1;
  const convertedAmount = (amount * rate).toFixed(2);

  return (
    <div className={darkMode ? 'page-wrapper dark-theme' : 'page-wrapper'}>
      <Navbar
        user={user}
        setUser={setUser}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />

      <div className="calculator-card">
        <h2 className="card-title">Currency Converter</h2>
        <p className="card-subtitle">Check live foreign exchange rates</p>

        <AmountBox amount={amount} setAmount={setAmount} />

        <div className="dropdown-row">
          <CurrencySelect
            label="From"
            selectedCurrency={fromCurrency}
            onChangeCurrency={setFromCurrency}
            currencyList={currencyList}
          />

          <CurrencySelect
            label="To"
            selectedCurrency={toCurrency}
            onChangeCurrency={setToCurrency}
            currencyList={currencyList}
          />
        </div>

        <ResultBox
          amount={amount}
          fromCurrency={fromCurrency}
          toCurrency={toCurrency}
          convertedAmount={convertedAmount}
        />
      </div>
    </div>
  );
}

export default App;
