
import { Link, useNavigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import { useEffect, useState } from "react";
import api from "./api/axios";

function Snippets() {
    const [snippet, setSnippet] = useState([]);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            try {
                const response = await api.get("/");

                if (response.status === 200) {
                    setSnippet(response.data.data);
                }
            } catch (error) {
                console.error(error.message);
                setError(error.response?.data?.message || error.message);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);
    const navigate=useNavigate()
    const handleDelete=async(id)=>{
          try {
           const check= window.confirm("Are you sure want to delete this Snippet ?")
           if(!check) return;
            await api.delete(`/${id}`)
            setSnippet((prev)=>prev.filter((item)=>item._id !==id))
            
           
          } catch (error) {
             console.error(error.message);
                setError(error.response?.data?.message || error.message);
          }
    }
    return (
        <>
            <Navbar />

            <main className="shell page">
                <div className="top">
                    <div>
                        <h1 className="heading">My Snippets</h1>
                        <p className="subtle">
                            Saved snippets across your workspace.
                        </p>
                    </div>

                    <Link to="/create" className="button primary">
                        Create Snippet
                    </Link>
                </div>

                <div className="grid">
                    {loading ? (
                        "Loading..."
                    ) : error ? (
                        error
                    ) : snippet.length === 0 ? (
                        "No snippets found."
                    ) : (
                        snippet.map((data) => (
                            <article className="card" key={data._id}>
                                <div>
                                    <div className="cardtop">
                                        <span className="badge violet">
                                            {data.language}
                                        </span>

                                        <span className="subtle">
                                            Created At{" "}
                                            {new Date(data.createdAt).toLocaleDateString()}
                                        </span>
                                    </div>

                                    <h2 className="cardhead cardtitle">
                                        {data.title}
                                    </h2>

                                    <p className="subtle cardcopy">
                                        {data.expiryAt
                                            ? `Expires At ${new Date(data.expiryAt).toLocaleDateString()}`
                                            : "Never expires"}
                                    </p>
                                </div>

                                <div>
                                    <Link
                                        to={`/view/${data._id}`}
                                        className="button"
                                    >
                                        Open Snippet
                                    </Link>
                                    <button style={{ marginLeft: "10px" , backgroundColor: "#8236f4" , color: "white",marginRight: "10px"}}
                                        onClick={()=>navigate(`/edit/${data._id}`)}
                                        className="button"
                                    >
                                        Edit Snippet
                                    </button>
                                    <button style={{ backgroundColor: "#f44336", color: "white" }}
                                        
                                        className="button"
                                        onClick={()=>handleDelete(data._id)}
                                    >
                                        Delete Snippet
                                    </button>
                                </div>
                                
                            </article>
                        ))
                    )}
                </div>
            </main>

            <footer className="footer">
                <div className="shell">Snippet Vault</div>
            </footer>
        </>
    );
}

export default Snippets;
