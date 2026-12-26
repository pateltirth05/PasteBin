
import { Link } from "react-router-dom";
import Navbar from "./components/Navbar";

function Snippets() {
    return (
        <>
        <Navbar/>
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
                    <article className="card">
                        <div>
                            <div className="cardtop">
                                <span className="badge violet">TypeScript</span>
                                <span className="subtle">Dec 25, 2026</span>
                            </div>

                            <h2 className="cardhead cardtitle">
                                Token verifier
                            </h2>

                            <p className="subtle cardcopy">
                                Bearer header parser and token decoder.
                            </p>
                        </div>

                        <div>
                            <Link to="/view" className="button">
                                Open Snippet
                            </Link>
                        </div>
                    </article>

                    <article className="card">
                        <div>
                            <div className="cardtop">
                                <span className="badge ok">Protected</span>
                                <span className="subtle">Expires in 7d</span>
                            </div>

                            <h2 className="cardhead cardtitle">
                                Webhook secret rotation
                            </h2>

                            <p className="subtle cardcopy">
                                Locked signing script for staging webhooks.
                            </p>
                        </div>

                        <div>
                            <Link to="/locked" className="button">
                                Unlock Snippet
                            </Link>
                        </div>
                    </article>
                </div>
            </main>

            <footer className="footer">
                <div className="shell">Snippet Vault</div>
            </footer>
        </>
    );
}

export default Snippets;
