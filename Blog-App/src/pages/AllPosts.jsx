import React, { useState, useEffect } from "react";
import appwriteService from "../appwrite/conf";
import { Container, PostCard } from "../components";

function AllPosts() {
  const [posts, setPosts] = useState([]);
  useEffect(() => {
    appwriteService.getAllPosts([]).then((posts) => {
      console.log("AllPosts API response:", posts);
      if (posts && posts.rows) {
        setPosts(posts.rows);
      } else {
        setPosts([]); // fallback to empty array
      }
    });
  }, []);

  return (
    <div className="w-full py-8">
      <Container>
        <div className="flex flex-wrap">
          {posts.map((post) => (
            <div key={post.$id} className="p-2 w-1/4">
              <PostCard {...post} />
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
}

export default AllPosts;
