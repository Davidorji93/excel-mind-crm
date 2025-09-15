import {useState} from 'react';
import API, { setAuth } from '../lib/api';
import Cookies from 'js-cookie';

export default function Assistant(){
  const [topic, setTopic] = useState('Programming');
  const [syllabus, setSyllabus] = useState(null);
  const [interests, setInterests] = useState('programming');

  async function gen(){
    setAuth(Cookies.get('token'));
    const res = await API.post('/ai/syllabus', { topic });
    setSyllabus(res.data.syllabus);
  }

  async function rec(){
    setAuth(Cookies.get('token'));
    const res = await API.post('/ai/recommend', { interests: interests.split(',') });
    alert('Recommendations: ' + (res.data.recommendations||[]).map(r=>r.title).join(', '));
  }

  return (
    <div className='container'>
      <h1 className='text-2xl mb-4'>AI Assistant</h1>
      <div className='bg-white p-4 rounded shadow mb-4'>
        <h3 className='font-semibold'>Generate syllabus</h3>
        <input className='w-full p-2 border rounded my-2' value={topic} onChange={e=>setTopic(e.target.value)} />
        <button className='px-3 py-1 rounded border' onClick={gen}>Generate</button>
        {syllabus && <pre className='mt-3'>{JSON.stringify(syllabus, null, 2)}</pre>}
      </div>
      <div className='bg-white p-4 rounded shadow'>
        <h3 className='font-semibold'>Recommend courses</h3>
        <input className='w-full p-2 border rounded my-2' value={interests} onChange={e=>setInterests(e.target.value)} />
        <button className='px-3 py-1 rounded border' onClick={rec}>Recommend</button>
      </div>
    </div>
  );
}
