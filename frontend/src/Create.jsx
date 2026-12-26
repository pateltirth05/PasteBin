import Navbar from "./components/Navbar";

function Create() {
    const handleSubmit = (event) => {
        event.preventDefault();
    };

    return (
        <><Navbar/>
            <main className="shell page">
                <div className="top">
                    <div>
                        <h1 className="heading">Create a snippet</h1>
                        <p className="subtle">
                            Write or paste code, pick a language, and set expiration or access rules.
                        </p>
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
                                placeholder="e.g. Rate limiter middleware"
                            />
                        </div>

                        <div>
                            <label className="label" htmlFor="language">Language</label>
                            <select className="select" id="language" name="language">
                                <option>TypeScript</option>
                                <option>JavaScript</option>
                                <option>Python</option>
                                <option>SQL</option>
                                <option>Bash</option>
                            </select>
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
                                placeholder="// Paste your code here..."
                                required
                            ></textarea>
                        </div>
                    </div>

                    <div className="controls">
                        <div>
                            <label className="label" htmlFor="expiration">Expiration</label>
                            <select className="select" id="expiration" name="expiration">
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
