import logo from './logo.svg';
import './App.css';
import Signup from './Signup';
import Signin from './Signin';
import { Link } from 'react-router-dom';

function App() {
  return (
    <div className="App">
      <h1>test home</h1>
      <Link to='/signup'><button>Signup</button></Link>
      <Link to='/signin'><button>Signin</button></Link>
    </div>
  );
}

export default App;
