
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "./api/axios";
import Navbar from "./components/Navbar";

function View() {

    const {id}=useParams()
    const [snippet,setSnippet]=useState(null)
    const [error,setError]=useState("")
    const [copy,setCopy]=useState(false)
    const [share,setShare]=useState(false)
    const [loading,setLoading]=useState(false)
    const navigate=useNavigate()
    const handleCopy=async()=>{
        await navigator.clipboard.writeText(snippet.code)
        setCopy(true)
        setTimeout(()=>{setCopy(false)},2000)
    }
    const handleShare=async()=>{
        const url= window.location.href
       await navigator.clipboard.writeText(url)
        setShare(true)
        setTimeout(()=>{setShare(false)},2000)
    }
    useEffect(()=>{
        const fetchSnippet=async()=>{
            setLoading(true)
            try {
                const token=localStorage.getItem("token")
                const response=await api.get(`/${id}`,{
                    headers:{Authorization:`Bearer ${token}`}
                })
                if(response.status===200)
                {
                    console.log("Fetched Successfully")
                    setSnippet(response.data.data)
                    setLoading(false)
                }
            } catch (error) {
                console.error(error.message)
                if(error.response?.status===401)
                {
                    navigate(`/locked/${id}`)
                }
                setError(error.response?.data?.message || error.message)
            }finally{
                setLoading(false)
            }
        }
        fetchSnippet()
    },[id])

  

    return (
        <>
        <Navbar/>
            <main className="shell page">
                {loading ? "Loading..." : error ? (<><p className="alert">{error}</p></>) : !snippet ? "Snippet Not Found... " :<>
                
                <div className="top">
                    <div>
                        <div className="meta">
                            <span className="badge violet">{snippet.language}</span>
                            <span className="badge">Created At {new Date(snippet.createdAt).toLocaleDateString()}</span>
                            <span className="badge">Expires at {new Date(snippet.expiryAt).toLocaleTimeString()}</span>
                        </div>

                        <h1 className="heading">{snippet.title}</h1>
                    </div>

                    <div className="actions viewactions">
                        <button type="button" className="button" onClick={handleCopy}>
                          {copy ? "Copied" :"Copy Code"}
                        </button>

                        <button type="button" className="button primary" onClick={handleShare}>
                           {share ? "Link Copied" : "Share Link"}
                        </button>
                    </div>
                </div>

                <div className="editor">
                    <div className="toolbar">
                        <div className="dots">
                            <span className="dot"></span>
                            <span className="dot"></span>
                            <span className="dot"></span>
                        </div>

                        <span className="file">{snippet.title}</span>
                        <span className="badge">Read-only</span>
                    </div>

                    <div className="pane">
                        <div className="gutter">
                           {snippet.code.split("\n").map((line, index) => (
    <span key={index}>{index + 1}</span>
))}
                        </div>

                        <pre className="code">{snippet.code}</pre>
                    </div>
                </div>
                </>}
            </main>

            <footer className="footer">
                <div className="shell">Snippet Vault</div>
            </footer>
        </>
    );
}

export default View;
