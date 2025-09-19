import React, { useState } from 'react'
import "./App.css"
import axios from "axios"

const App = () => {
  const [prompt,setPrompt] = useState("");
  const [response , setResponse ] = useState("");
  const [loading, setLoading] = useState(false);

  const handlesubmit = async(e)=>{
  e.preventDefault();
  setLoading(true);
  try{
    const res = await axios.post("http://localhost:8000/api/gemini/generate",{prompt});
    setResponse(res.data.response);

  }catch(err){
    console.error("tthe erro is "+err)
    setResponse("something went wrong");
    setLoading(false);
  }
  };
  return (
    <div className='app'>
      <h1>AI chat</h1>
      <form onSubmit={handlesubmit}>
        <input type="text"
        value={prompt}
        placeholder='Ask your doubt'
        onChange={(e) => setPrompt(e.target.value)}
        style={{ width:"300px",padding:"10px"}}
         />
         <button type='submit' disabled={loading}>{loading ? "Loading..." : "send"} </button>
      </form>
      {response && (
        <div>
      <h3>Response:</h3>
      <p>{response} </p>
        </div>
      )}
      
    </div>
  )
}

export default App
