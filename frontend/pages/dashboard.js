import {useEffect, useState} from 'react';
import Cookies from 'js-cookie';
import API, { setAuth } from '../lib/api';
import {useRouter} from 'next/router';
import io from 'socket.io-client';

let socket;
export default function Dashboard(){
  const [me, setMe] = useState(null);
  const [notifications, setNotifications] = useState([]);

  useEffect(()=>{
    const token = Cookies.get('token');
    if(!token) { window.location.href = '/login'; return; }
    setAuth(token);
    // decode minimal info from token by calling a protected endpoint in a full impl
    setMe({ role: 'STUDENT', name: 'Student' });
    socket = io(process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000');
    socket.on('enrollment_requested', data => setNotifications(n=>[{type:'enrollment',...data}, ...n]));
    socket.on('assignment_graded', data => setNotifications(n=>[{type:'graded',...data}, ...n]));
    return ()=> socket?.disconnect();
  },[]);

  return (
    <div className='container'>
      <div className='flex justify-between items-center mb-6'>
        <h1 className='text-2xl'>Dashboard</h1>
        <div>
          <button className='px-3 py-1 rounded border' onClick={()=>window.location.href='/courses'}>Courses</button>
          <button className='px-3 py-1 rounded border' onClick={()=>window.location.href='/ai-assistant'}>AI</button>
        </div>
      </div>

      <div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
        <div className='bg-white p-4 rounded shadow'>
          <h3 className='font-semibold'>Welcome</h3>
          <p>Role: {me?.role}</p>
        </div>
        <div className='bg-white p-4 rounded shadow col-span-2'>
          <h3 className='font-semibold'>Notifications</h3>
          <ul>
            {notifications.map((n, idx)=>(<li key={idx} className='border-b py-2'>{n.type} - {n.enrollmentId || n.assignmentId || JSON.stringify(n)}</li>))}
          </ul>
        </div>
      </div>
    </div>
  );
}
