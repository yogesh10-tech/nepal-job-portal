import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import Jobs from './pages/Jobs';
import Post from './pages/Post';
import Apply from './pages/Apply';
export default function App(){
  return (
    <Router>
      <div className='app'>
        <nav className='nav'>
          <Link to='/'>Home</Link> | <Link to='/jobs'>Jobs</Link> | <Link to='/post'>Post Job</Link> | <Link to='/apply'>Apply</Link>
        </nav>
        <main>
          <Routes>
            <Route path='/' element={<Home/>} />
            <Route path='/jobs' element={<Jobs/>} />
            <Route path='/post' element={<Post/>} />
            <Route path='/apply' element={<Apply/>} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}
