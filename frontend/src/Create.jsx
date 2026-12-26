import { useState } from "react";
import Navbar from "./components/Navbar";
import api from "./api/axios.js";
import { useNavigate } from "react-router-dom";

function Create() {
    const[error,setError]=useState("")
    const [formData,setformData]=useState({
        title:"",
        code:"",
        language:"",
        expiryAt:"never",
        password:""
    })
    const navigate=useNavigate()
    const handleChange=(e)=>{
        const {value,name}=e.target
        setformData({
            ...formData,[name]:value
        })
    }
    const handleSubmit=async(e)=>{
      e.preventDefault()
      let expiryAt = null;

const now = new Date();

switch (formData.expiryAt) {
    case "1h":
        expiryAt = new Date(now.getTime() + 60 * 60 * 1000);
        break;

    case "24h":
        expiryAt = new Date(now.getTime() + 24 * 60 * 60 * 1000);
        break;

    case "7d":
        expiryAt = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
        break;

    case "30d":
        expiryAt = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000);
        break;

    default:
        expiryAt = null;
}
const data = {
    ...formData,
    expiryAt
};
try {
    const response=await api.post("/",data)
    const resid=response.data.data._id
    if(response.status===201)
    {
        console.log("Snippet created")
        navigate(`/view/${resid}`)
    }
    
} catch (error) {
    console.error(error.message)
    setError(error.response?.data?.message || error.message)
}
    }
    return (
        <><Navbar/>
            <main className="shell page">
                <div className="top">
                    <div>
                        <h1 className="heading">Create a snippet</h1>
                        <p className="subtle">
                            Write or paste code, pick a language, and set expiration or access rules.
                        </p>
                        { error}
                    </div>
                </div>

                <form className="stack" onSubmit={handleSubmit}>
                    <div className="row">
                        <div>
                            <label className="label" htmlFor="title">Title</label>
                            <input
                                className="input"
                                id="title"
                                name="title"
                                type="text"
                                value={formData.title}
                                onChange={handleChange}
                                placeholder="e.g. Rate limiter middleware"
                            />
                        </div>

                        <div>
                            <label className="label" htmlFor="language">Language</label>
                             <input
                                className="input"
                                id="language"
                                name="language"
                                type="text"
                                value={formData.language}
                                onChange={handleChange}
                                placeholder="e.g TypeScript"
                            />
                        </div>
                    </div>

                    <div className="editor">
                        <div className="toolbar">
                            <div className="dots">
                                <span className="dot"></span>
                                <span className="dot"></span>
                                <span className="dot"></span>
                            </div>

                            <span className="file">snippet.code</span>
                            <span className="badge violet">Editor</span>
                        </div>

                        <div className="pane">
                            <div className="gutter">
                                {Array.from({ length: 10 }, (_, index) => (
                                    <span key={index}>{index + 1}</span>
                                ))}
                            </div>

                            <textarea
                                className="source"
                                name="code"
                                value={formData.code}
                                onChange={handleChange}
                                placeholder="// Paste your code here..."
                                required
                            ></textarea>
                        </div>
                    </div>

                    <div className="controls">
                        <div>
                            <label className="label" htmlFor="expiryAt">Expiration</label>
                            <select className="select" id="expiration" name="expiryAt" value={formData.expiryAt} onChange={handleChange}>
                                <option value="never">Never</option>
                                <option value="1h">1 hour</option>
                                <option value="24h">24 hours</option>
                                <option value="7d">7 days</option>
                                <option value="30d">30 days</option>
                            </select>
                        </div>

                        <div>
                            <label className="label" htmlFor="password">Password protection</label>
                            <input
                                className="input"
                                id="password"
                                name="password"
                                type="password"
                                value={formData.password}
                                onChange={handleChange}
                                placeholder="Optional password"
                            />
                        </div>

                        <button type="submit" className="button primary tall">
                            Create Snippet
                        </button>
                    </div>
                </form>
            </main>

            <footer className="footer">
                <div className="shell">Snippet Vault</div>
            </footer>
        </>
    );
}

export default Create;
