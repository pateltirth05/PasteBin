import Navbar from "./components/Navbar";

function Locked() {
    const handleSubmit = (event) => {
        event.preventDefault();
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
                            placeholder="Password"
                            required
                        />

                        <button type="submit" className="button primary tall wide">
                            Unlock
                        </button>
                    </form>

                    <div className="alert">
                        Incorrect password. Please try again.
                    </div>
                </div>
            </main>

            <footer className="footer">
                <div className="shell">Snippet Vault</div>
            </footer>
        </>
    );
}

export default Locked;
