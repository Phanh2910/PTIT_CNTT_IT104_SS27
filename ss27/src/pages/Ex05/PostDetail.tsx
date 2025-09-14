import { useParams } from "react-router-dom";
import { post } from "../pages/BlogData";

const PostDetail = () => {
  const { id } = useParams();
  const posts = post.find(p => p.id === id);

  if (!posts) {
    return <div><h2>Bài viết không tồn tại.</h2></div>;
  }

  return (
    <div>
      <h2>{posts.title}</h2>
      <p>{posts.content}</p>
    </div>
  );
};

export default PostDetail;