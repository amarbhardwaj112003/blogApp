import "react";
import { Link } from "react-router-dom";
import { useAuthStore } from "../../store/auth";

function Header() {
    const [isLoggedIn] = useAuthStore((state) => [state.isLoggedIn, state.user]);

    return (
        <header className="navbar-sticky header-static" style={{ background: "linear-gradient(to right, #8B5CF6, #EC4899, #F43F5E)" }}>
            <nav className="navbar navbar-expand-lg">
                <div className="container">
                    <Link className="navbar-brand" to="/">
                        <h2 style={{color:"#00FFFF"}}>&lt;A/B&gt;Blog</h2>

                        {/* <img className="navbar-brand-item dark-mode-item" src="../imge/logo.webp" style={{ width: "200px", height:"60px" }} alt="logo" /> */}
                    </Link>
                    <button className="navbar-toggler ms-auto" type="button" data-bs-toggle="collapse" data-bs-target="#navbarCollapse" aria-controls="navbarCollapse" aria-expanded="false" aria-label="Toggle navigation">
                        <span className="h6 d-none d-sm-inline-block text-white">Menu</span>
                        <span className="navbar-toggler-icon" />
                    </button>
                    <div className="collapse navbar-collapse" id="navbarCollapse">
                        <ul className="navbar-nav navbar-nav-scroll ms-auto">
                            <li className="nav-item">
                                <Link className="nav-link text-white" to="/"><i className="bi bi-house-door-fill me-2"></i>Home</Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link text-white" to="/category/"><i className="bi bi-grid-fill me-2"></i>Category</Link>
                            </li>
                            <li className="nav-item dropdown">
                                <a className="nav-link dropdown-toggle text-white" href="#" id="pagesMenu" data-bs-toggle="dropdown"><i className="bi bi-files me-2"></i>Pages</a>
                                <ul className="dropdown-menu bg-dark">
                                    <li><Link className="dropdown-item text-white" to="/about/"><i className="bi bi-person-lines-fill me-2"></i> About</Link></li>
                                    <li><Link className="dropdown-item text-white" to="/contact/"><i className="bi bi-telephone-fill me-2"></i> Contact</Link></li>
                                </ul>
                            </li>
                            <li className="nav-item dropdown">
                                <a className="nav-link dropdown-toggle text-white" href="#" id="dashboardMenu" data-bs-toggle="dropdown"><i className="bi bi-person-lines-fill me-2"></i>Dashboard</a>
                                <ul className="dropdown-menu bg-dark">
                                    <li><Link className="dropdown-item text-white" to="/dashboard/"><i className="fas fa-user me-2"></i> Dashboard</Link></li>
                                    <li><Link className="dropdown-item text-white" to="/posts/"><i className="bi bi-grid-fill me-2"></i> Posts</Link></li>
                                    <li><Link className="dropdown-item text-white" to="/add-post/"><i className="fas fa-plus-circle me-2"></i> Add Post</Link></li>
                                    <li><Link className="dropdown-item text-white" to="/comments/"><i className="bi bi-chat-left-quote-fill me-2"></i> Comments</Link></li>
                                    <li><Link className="dropdown-item text-white" to="/notifications/"><i className="fas fa-bell me-2"></i> Notifications</Link></li>
                                    <li><Link className="dropdown-item text-white" to="/profile/"><i className="fas fa-user-gear me-2"></i> Profile</Link></li>
                                </ul>
                            </li>
                            <li className="nav-item ms-3">
                                {isLoggedIn() ? (
                                    <>
                                        <Link to={"/dashboard/"} className="btn btn-gradient-blue me-2">
                                            Dashboard <i className="bi bi-grid-fill"></i>
                                        </Link>
                                        <Link to={"/logout/"} className="btn btn-gradient-red">
                                            Logout <i className="fas fa-sign-out-alt"></i>
                                        </Link>
                                    </>
                                ) : (
                                    <>
                                        <Link to={"/register/"} className="btn btn-gradient-green me-2">
                                            Register <i className="fas fa-user-plus"></i>
                                        </Link>
                                        <Link to={"/login/"} className="btn btn-gradient-purple">
                                            Login <i className="fas fa-sign-in-alt"></i>
                                        </Link>
                                    </>
                                )}
                            </li>
                        </ul>
                    </div>
                </div>
            </nav>

            {/* Custom Button Styles */}
            <style>
                {`
                    .btn-gradient-blue {
                        background: linear-gradient(to right, #4f46e5, #3b82f6);
                        color: white;
                        border: none;
                        padding: 8px 16px;
                        border-radius: 8px;
                        transition: all 0.3s;
                    }
                    .btn-gradient-blue:hover {
                        background: linear-gradient(to right, #3b82f6, #2563eb);
                    }

                    .btn-gradient-red {
                        background: linear-gradient(to right, #f87171, #ef4444);
                        color: white;
                        border: none;
                        padding: 8px 16px;
                        border-radius: 8px;
                        transition: all 0.3s;
                    }
                    .btn-gradient-red:hover {
                        background: linear-gradient(to right, #ef4444, #dc2626);
                    }

                    .btn-gradient-green {
                        background: linear-gradient(to right, #22c55e, #16a34a);
                        color: white;
                        border: none;
                        padding: 8px 16px;
                        border-radius: 8px;
                        transition: all 0.3s;
                    }
                    .btn-gradient-green:hover {
                        background: linear-gradient(to right, #16a34a, #15803d);
                    }

                    .btn-gradient-purple {
                        background: linear-gradient(to right, #a855f7, #9333ea);
                        color: white;
                        border: none;
                        padding: 8px 16px;
                        border-radius: 8px;
                        transition: all 0.3s;
                    }
                    .btn-gradient-purple:hover {
                        background: linear-gradient(to right, #9333ea, #7e22ce);
                    }
                `}
            </style>
        </header>
    );
}

export default Header;
