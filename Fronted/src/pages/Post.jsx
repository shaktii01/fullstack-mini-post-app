import React, { useEffect, useState } from 'react'
import axios from 'axios'
const Post = () => {

  const [posts, setposts] = useState([])

  useEffect(() => {

    axios.get('http://localhost:3000/post').then((res) => {
      setposts(res.data.posts.reverse())
      
    })
  }, [])


  return (
    <section className="min-h-screen bg-gray-100 py-10 px-4">
      <h2 className="text-3xl font-semibold text-center mb-8 text-gray-800">
        Feed
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {posts.map((post) => (
          <div
            key={post._id}
            className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition duration-300"
          >
            <img
              src={post.img}
              alt="post"
              className="w-full h-56 object-cover"
            />

            <div className="p-4">
              <p className="text-gray-700 text-sm">{post.caption}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};


export default Post
