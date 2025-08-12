import React, {useState} from 'react';
import axios from 'axios';
export default function Apply(){
  const [msg,setMsg] = useState('');
  async function onSubmit(e){
    e.preventDefault();
    const fd = new FormData(e.target);
    try{
      const res = await axios.post('/api/apply', fd, { headers: {'Content-Type':'multipart/form-data'}});
      setMsg(res.data.success ? 'Applied. ID: ' + res.data.application._id : 'Error');
      e.target.reset();
    }catch(err){ setMsg('Error: '+ (err.response?.data?.error || err.message)); }
  }
  return (
    <div>
      <h2>Apply</h2>
      <form onSubmit={onSubmit} className='card' encType='multipart/form-data'>
        <label>Job ID<input name='jobId' required/></label>
        <label>Name<input name='name' required/></label>
        <label>Email<input name='email' type='email' required/></label>
        <label>Phone<input name='phone' /></label>
        <label>Cover<textarea name='cover'></textarea></label>
        <label>Resume<input type='file' name='resume' accept='.pdf,.doc,.docx' /></label>
        <button type='submit'>Apply</button>
      </form>
      <p>{msg}</p>
    </div>
  );
}
