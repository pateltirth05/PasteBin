import Navbar from "./components/Navbar";

function Home() {
    return (
        <>
        <Navbar/>
            <main className="shell">
                <section className="hero">
                    <div>
                        <h1 className="title">
                            Your code. Your space. Your control.
                        </h1>

                        <p className="copy">
                            Store, share, expire, and password-protect code snippets inside a calm workspace built for speed and precision.
                        </p>

                        <div className="actions">
                            <a href="/create" className="button primary tall">
                                Create a Snippet
                            </a>

                            <a href="/snippets" className="button tall">
                                Explore
                            </a>
                        </div>
                    </div>

                    <div className="editor">
                        <div className="toolbar">
                            <div className="dots">
                                <span className="dot"></span>
                                <span className="dot"></span>
                                <span className="dot"></span>
                            </div>

                            <span className="file">verifyToken.ts</span>
                            <span className="badge violet">TypeScript</span>
                        </div>

                        <div className="pane">
                            <div className="gutter">
                                {[1, 2, 3, 4, 5, 6, 7, 8].map((number) => (
                                    <span key={number}>{number}</span>
                                ))}
                            </div>

                            <pre className="code">{`export async function verifyToken(header?: string) {
  if (!header?.startsWith("Bearer ")) {
    throw new Error("Unauthorized");
  }
  const token = header.slice(7);
  return decodeVaultToken(token);
}`}</pre>
                        </div>
                    </div>
                </section>

                <section className="features">
                    <article className="feature">
                        <div className="glyph">↗</div>
                        <h2 className="cardhead">Instant sharing</h2>
                        <p className="subtle">Copy a clean snippet link and share it with teammates in one click.</p>
                    </article>

                    <article className="feature">
                        <div className="glyph">⌘</div>
                        <h2 className="cardhead">Password protection</h2>
                        <p className="subtle">Gate sensitive scripts and configs behind a dedicated unlock screen.</p>
                    </article>

                    <article className="feature">
                        <div className="glyph">◷</div>
                        <h2 className="cardhead">Expiring snippets</h2>
                        <p className="subtle">Set automatic lifespans from one hour to thirty days or keep forever.</p>
                    </article>

                    <article className="feature">
                        <div className="glyph">{`{ }`}</div>
                        <h2 className="cardhead">Multiple languages</h2>
                        <p className="subtle">Aligned monospace formatting for TypeScript, Python, SQL, Go, and more.</p>
                    </article>
                </section>
            </main>

            <footer className="footer">
                <div className="shell">Snippet Vault</div>
            </footer>
        </>
    );
}

export default Home;
