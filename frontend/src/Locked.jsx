import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import Navbar from "./components/Navbar";
import { useState } from "react";
import api from "./api/axios";

function Locked() {
    const {id}=useParams()
    const [password,setPassword]=useState("")
    const [error,setError]=useState(null)
    const navigate=useNavigate()
    const [searchParams] = useSearchParams();
const redirect = searchParams.get("redirect");
    const handleSubmit = async(e) => {
        e.preventDefault();
        try {
            const response=await api.post(`/${id}/verify`,{password})
            if(response.status===200)
            {
                console.log("correct Password")
                localStorage.setItem("token",response.data.token)
                navigate(redirect === "edit" ? `/edit/${id}` : `/view/${id}`);
            }
        } catch (error) {
            console.error(error.message)
            setError("Incorrect password. Please try again.");
        }
    };
   
    return (
        <>
        <Navbar/>
            <main className="center">
                <div className="lock">
                    <div className="lockmark">⌘</div>

                    <h1 className="heading">
                        This snippet is protected.
                    </h1>

                    <p className="subtle">
                        Enter the password to unlock and view this snippet.
                    </p>

                    <form className="stack" onSubmit={handleSubmit}>
                        <input
                            className="input"
                            type="password"
                            name="password"
                            value={password}
                            onChange={(e)=>setPassword(e.target.value)}
                            placeholder="Password"
                            required
                        />

                        <button type="submit" className="button primary tall wide">
                            Unlock
                        </button>
                    </form>
     { error &&  <div className="alert">
                        {error}
                    </div>}
                   
                </div>
            </main>

            <footer className="footer">
                <div className="shell">Snippet Vault</div>
            </footer>
        </>
    );
}

export default Locked;
