import React, {useState} from 'react';
import axios from 'axios';
export default function Post(){
  const [msg,setMsg] = useState('');
  async function onSubmit(e){
    e.preventDefault();
    const fd = new FormData(e.target);
    const payload = Object.fromEntries(fd);
    try{
      // For demo, posting without auth. In production, include JWT header.
      const res = await axios.post('/api/jobs', payload);
      setMsg(res.data.success ? 'Job posted ID: ' + res.data.job._id : 'Error');
      e.target.reset();
    }catch(err){ setMsg('Error: '+ (err.response?.data?.error || err.message)); }
  }
  return (
    <div>
      <h2>Post Job</h2>
      <form onSubmit={onSubmit} className='card'>
        <label>Title<input name='title' required/></label>
        <label>Company<input name='company' required/></label>
        <label>Location<select name='location'><option>Kathmandu</option><option>Pokhara</option></select></label>
        <label>Description<textarea name='description'></textarea></label>
        <label>Deadline<input type='date' name='deadline' /></label>
        <label>Contact<input name='contact' /></label>
        <button type='submit'>Post</button>
      </form>
      <p>{msg}</p>
    </div>
  );
}
