import logo from './logo.svg';
import './App.css';
import { useState } from 'react';
import Profile from './components/Profile';
import 'bootstrap/dist/css/bootstrap.min.css';
function App() {
  const [studient, setstudient] = useState([
    {name:"Leila", age:30 ,img:'./photos.jpg', profession:"FULL STACK DEV"}
  ]);
  const [show, setshow] = useState(false);

  return (
    <div className="App">
    <div className='buttonn'>
     <button onClick={()=>setshow(!show)}>Show</button>
     </div>
     <Profile studient={studient} show={show}/>
    </div>
  );
}

export default App;
