
import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from './api/axios';
import Navbar from './components/Navbar';

const Edit = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        title: "",
        code: "",
        language: "",
        expiryAt: "never",
        password: ""
    });

    const [originalExpiry, setOriginalExpiry] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchSnippet = async () => {
            try {
                const token = localStorage.getItem("token");

                const response = await api.get(`/${id}`, {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });

                const data = response.data.data;

                setOriginalExpiry(data.expiryAt || null);

                setFormData({
                    title: data.title || "",
                    code: data.code || "",
                    language: data.language || "",
                    expiryAt: "unchanged",
                    password: ""
                });

            } catch (error) {
                if (error.response?.status === 401) {
                    navigate(`/locked/${id}?redirect=edit`);
                    return;
                }

                setError(error.response?.data?.message || error.message);
            } finally {
                setLoading(false);
            }
        };

        fetchSnippet();
    }, [id, navigate]);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        let expiryAt;

        if (formData.expiryAt === "unchanged") {
            expiryAt = originalExpiry;
        } else if (formData.expiryAt === "never") {
            expiryAt = null;
        } else {
            const now = new Date();

            if (formData.expiryAt === "1h") {
                now.setHours(now.getHours() + 1);
            } else if (formData.expiryAt === "24h") {
                now.setHours(now.getHours() + 24);
            } else if (formData.expiryAt === "7d") {
                now.setDate(now.getDate() + 7);
            } else if (formData.expiryAt === "30d") {
                now.setDate(now.getDate() + 30);
            }

            expiryAt = now;
        }

        const data = {
            title: formData.title,
            code: formData.code,
            language: formData.language,
            expiryAt,
            password: formData.password
        };

        try {
            const response = await api.put(`/${id}`, data);

            if (response.status === 200) {
                navigate(`/view/${id}`);
            }
        } catch (error) {
            setError(error.response?.data?.message || error.message);
        }
    };

    return (
        <>
            <Navbar />

            <main className="shell page">
                <div className="top">
                    <div>
                        <h1 className="heading">Update a snippet</h1>
                        <p className="subtle">
                            Edit your code, language, expiration or password.
                        </p>
                        {error}
                    </div>
                </div>

                {loading ? (
                    "Loading snippet..."
                ) : (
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
                                    required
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
                                    required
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
                                    required
                                />
                            </div>
                        </div>

                        <div className="controls">
                            <div>
                                <label className="label" htmlFor="expiryAt">Expiration</label>
                                <select
                                    className="select"
                                    id="expiryAt"
                                    name="expiryAt"
                                    value={formData.expiryAt}
                                    onChange={handleChange}
                                >
                                    <option value="unchanged">Keep existing expiration</option>
                                    <option value="never">Never</option>
                                    <option value="1h">1 hour</option>
                                    <option value="24h">24 hours</option>
                                    <option value="7d">7 days</option>
                                    <option value="30d">30 days</option>
                                </select>
                            </div>

                            <div>
                                <label className="label" htmlFor="password">
                                    Change password (optional)
                                </label>
                                <input
                                    className="input"
                                    id="password"
                                    name="password"
                                    type="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    placeholder="Leave blank to keep existing password"
                                />
                            </div>

                            <button type="submit" className="button primary tall">
                                Update Snippet
                            </button>
                        </div>
                    </form>
                )}
            </main>

            <footer className="footer">
                <div className="shell">Snippet Vault</div>
            </footer>
        </>
    );
};

export default Edit;
