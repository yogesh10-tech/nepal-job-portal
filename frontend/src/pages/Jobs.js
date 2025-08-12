import React, {useEffect, useState} from 'react';
import axios from 'axios';
export default function Jobs(){
  const [jobs,setJobs] = useState([]);
  useEffect(()=>{ axios.get('/api/jobs').then(r=>setJobs(r.data.jobs || r.data)).catch(console.error); },[]);
  return (
    <div>
      <h2>Jobs</h2>
      {jobs.length===0 ? <p>No jobs yet.</p> : jobs.map(j=>(
        <div key={j._id} className='card' style={{marginBottom:10}}>
          <h3>{j.title}</h3>
          <small>{j.company} — {j.location}</small>
          <p>{j.description}</p>
          <p>Job ID: <code>{j._id}</code></p>
        </div>
      ))}
    </div>
  );
}
