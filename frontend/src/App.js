import React, {useEffect, useState} from 'react';

function App(){
  const [posts, setPosts] = useState([]);
  useEffect(()=>{
    fetch('/api/posts').then(r=>r.json()).then(setPosts).catch(()=>setPosts([]));
  }, []);
  return (
    <div style={{padding:20}}>
      <h1>My Blog</h1>
      <ul>
        {posts.map(p=>(
          <li key={p.id}><h3>{p.title}</h3><p>{p.body}</p></li>
        ))}
      </ul>
    </div>
  );
}
export default App;
