
import { Link } from "react-router-dom";
import Navbar from "./components/Navbar";

function About() {
    return (
        <>
        <Navbar/>
            <main className="shell page">

                <section className="about">
                    <span className="badge violet">ABOUT SNIPPET VAULT</span>

                    <h1 className="title">
                        Your code deserves
                        <br />
                        a better home.
                    </h1>

                    <p className="copy">
                        A simple and focused space for developers to save,
                        protect, and share the little pieces of code that
                        make a big difference.
                    </p>

                    <div className="aboutstats">
                        <div>
                            <strong>01</strong>
                            <span>Create</span>
                        </div>
                        <div>
                            <strong>02</strong>
                            <span>Protect</span>
                        </div>
                        <div>
                            <strong>03</strong>
                            <span>Share</span>
                        </div>
                    </div>
                </section>

                <section className="aboutintro">
                    <div>
                        <span className="badge">THE IDEA</span>
                        <h2 className="heading">
                            Built around the way developers work.
                        </h2>
                    </div>

                    <p className="copy">
                        Useful code often ends up scattered across projects,
                        notes, messages, and temporary files. Finding it
                        again shouldn't be another task.

                        <br /><br />

                        Snippet Vault brings your reusable code into one
                        organized workspace, with simple sharing controls
                        and privacy options when you need them.
                    </p>
                </section>

                <section className="aboutfeatures">
                    <div className="abouthead">
                        <span className="badge violet">CORE FEATURES</span>
                        <h2 className="heading">
                            Small details. Useful capabilities.
                        </h2>
                    </div>

                    <div className="features">
                        <article className="feature">
                            <div className="glyph">↗</div>
                            <h2 className="cardhead">Instant sharing</h2>
                            <p className="subtle">
                                Share code through a unique link without
                                sending entire files.
                            </p>
                        </article>

                        <article className="feature">
                            <div className="glyph">⌑</div>
                            <h2 className="cardhead">Password protection</h2>
                            <p className="subtle">
                                Keep private snippets protected with
                                password verification.
                            </p>
                        </article>

                        <article className="feature">
                            <div className="glyph">◷</div>
                            <h2 className="cardhead">Automatic expiry</h2>
                            <p className="subtle">
                                Set an expiration time for temporary
                                snippets.
                            </p>
                        </article>

                        <article className="feature">
                            <div className="glyph">{`{ }`}</div>
                            <h2 className="cardhead">Multiple languages</h2>
                            <p className="subtle">
                                Store snippets from different programming
                                languages in one place.
                            </p>
                        </article>
                    </div>
                </section>

                <section className="aboutsteps">
                    <div className="abouthead">
                        <span className="badge">HOW IT WORKS</span>
                        <h2 className="heading">
                            From code to shareable snippet.
                        </h2>
                    </div>

                    <div className="steps">
                        <article className="step">
                            <span>01</span>
                            <h3>Create your snippet</h3>
                            <p>
                                Add your code and choose its programming
                                language.
                            </p>
                        </article>

                        <article className="step">
                            <span>02</span>
                            <h3>Choose your settings</h3>
                            <p>
                                Add password protection or set an
                                expiration time.
                            </p>
                        </article>

                        <article className="step">
                            <span>03</span>
                            <h3>Share your code</h3>
                            <p>
                                Generate a unique link and access your
                                snippet whenever you need it.
                            </p>
                        </article>
                    </div>
                </section>

                <section className="aboutcta">
                    <h2 className="heading">
                        Ready to keep your code organized?
                    </h2>

                    <p className="copy">
                        Create your first snippet and keep your useful code
                        within reach.
                    </p>

                    <Link to="/create" className="button primary tall">
                        Create a Snippet
                    </Link>
                </section>

            </main>

            <footer className="footer">
                <div className="shell">Snippet Vault</div>
            </footer>
        </>
    );
}

export default About;
