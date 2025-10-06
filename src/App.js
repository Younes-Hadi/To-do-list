import { Route, Routes } from 'react-router';
import './App.css';
import Navbar from './components/Navbar';
import Tasks from './components/Tasks';

function App() {
  return (
    <div className="App">
      <Navbar />
      <Routes>
        <Route path='/' element={<Tasks />} />
      </Routes>
    </div>
  );
}

export default App;