import { useState } from "react";

export default function Likes() {
  const [likes, setLikes] = useState(0);
  const [dislikes, setDislikes] = useState(0);

  return (
    <div className="container">
      <div className="block">
        <h2>Likes</h2>
        <p>{likes}</p>
        <button className="btn like" onClick={() => setLikes(likes + 1)}>
          Curtir
        </button>
      </div>

      <div className="block">
        <h2>Dislikes</h2>
        <p>{dislikes}</p>
        <button className="btn dislike" onClick={() => setDislikes(dislikes + 1)}>
          Não curtir
        </button>
      </div>
    </div>
  );
}





/*import { useState } from "react";

export default function Likes() {
  const [likes, setLikes] = useState(0);
  const [dislikes, setDislikes] = useState(0);

  return (
    <div>
      <p>Likes: {likes}</p>
      <p>Dislikes: {dislikes}</p>

      <button onClick={() => setLikes(likes + 1)}>Curtir</button>
      <button onClick={() => setDislikes(dislikes + 1)}>Não curtir</button>
    </div>
  );
}
*/