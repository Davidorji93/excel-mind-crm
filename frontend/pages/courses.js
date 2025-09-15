import {useEffect, useState} from 'react';
import API, { setAuth } from '../lib/api';
import Cookies from 'js-cookie';

export default function Courses(){
  const [list, setList] = useState([]);
  useEffect(()=>{ setAuth(Cookies.get('token')); API.get('/courses').then(r=>setList(r.data)); },[]);
  return (
    <div className='container'>
      <h1 className='text-2xl mb-4'>Courses</h1>
      <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
        {list.map(c=>(
          <div key={c.id} className='bg-white p-4 rounded shadow'>
            <h3 className='font-semibold'>{c.title}</h3>
            <p>Credits: {c.credits}</p>
            <button className='mt-2 px-3 py-1 rounded border' onClick={()=>API.post('/courses/enroll',{courseId:c.id}).then(()=>alert('enrolled'))}>Enroll</button>
          </div>
        ))}
      </div>
    </div>
  );
}
