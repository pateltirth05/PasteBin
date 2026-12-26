
import { useState } from "react";

function View() {
    const [copied, setCopied] = useState(false);
    const [shared, setShared] = useState(false);

    const code = `export async function verifyToken(header?: string) {
  if (!header?.startsWith("Bearer ")) throw new Error("Unauthorized");
  return decodeVaultToken(header.slice(7));
}`;

    const handleCopy = async () => {
        await navigator.clipboard.writeText(code);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const handleShare = async () => {
        await navigator.clipboard.writeText(window.location.href);
        setShared(true);
        setTimeout(() => setShared(false), 2000);
    };

    return (
        <>
            <main className="shell page">
                <div className="top">
                    <div>
                        <div className="meta">
                            <span className="badge violet">TypeScript</span>
                            <span className="badge">Created Dec 25, 2026</span>
                            <span className="badge">Expires in 7 days</span>
                        </div>

                        <h1 className="heading">Token verifier</h1>
                    </div>

                    <div className="actions viewactions">
                        <button type="button" className="button" onClick={handleCopy}>
                            {copied ? "Copied!" : "Copy Code"}
                        </button>

                        <button type="button" className="button primary" onClick={handleShare}>
                            {shared ? "Link Copied!" : "Share Link"}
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

                        <span className="file">verifyToken.ts</span>
                        <span className="badge">Read-only</span>
                    </div>

                    <div className="pane">
                        <div className="gutter">
                            {code.split("\n").map((line, index) => (
                                <span key={index}>{index + 1}</span>
                            ))}
                        </div>

                        <pre className="code">{code}</pre>
                    </div>
                </div>
            </main>

            <footer className="footer">
                <div className="shell">Snippet Vault</div>
            </footer>
        </>
    );
}

export default View;
