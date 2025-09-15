import {useState} from 'react';
import API, { setAuth } from '../lib/api';
import Cookies from 'js-cookie';
import {useRouter} from 'next/router';

export default function Login(){
  const [email,setEmail]=useState('student@example.com');
  const [password,setPassword]=useState('Password123');
  const router = useRouter();

  async function submit(e){
    e.preventDefault();
    try{
      const res = await API.post('/auth/login', {email, password});
      const token = res.data.token;
      Cookies.set('token', token);
      setAuth(token);
      router.push('/dashboard');
    }catch(err){
      alert('Login failed');
    }
  }

  return (
    <div className='container'>
      <div className='bg-white p-6 rounded shadow'>
        <h1 className='text-2xl mb-4'>Sign in</h1>
        <form onSubmit={submit} className='space-y-3'>
          <input className='w-full p-2 border rounded' value={email} onChange={e=>setEmail(e.target.value)} />
          <input className='w-full p-2 border rounded' type='password' value={password} onChange={e=>setPassword(e.target.value)} />
          <button className='bg-blue-600 text-white px-4 py-2 rounded'>Sign in</button>
        </form>
      </div>
    </div>
  );
}
