import { Link } from "react-router-dom";
import { post } from "../pages/BlogData";

const Post = () => {
  return (
    <div>
      <h2>Danh sách bài viết</h2>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {post.map(post => (
          <li key={post.id} style={{ marginBottom: 24, borderBottom: "1px solid #eee", paddingBottom: 16 }}>
            <h3>
              <Link to={`/blog/posts/${post.id}`}>{post.title}</Link>
            </h3>
            <p>{post.excerpt}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Post;