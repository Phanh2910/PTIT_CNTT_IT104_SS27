import { Outlet, Link } from "react-router-dom";
import "../Ex05/BlogLayout.css";

const BlogLayout = () => {
  return (
    <div className="blog-layout">
      <header className="blog-header">
        <h1>My Blog</h1>
      </header>
      <div className="blog-body">
        <aside className="blog-sidebar">
          <nav>
            <ul>
              <li><Link to="/blog/posts">Posts</Link></li>
            </ul>
          </nav>
        </aside>
        <main className="blog-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default BlogLayout;