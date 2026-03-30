import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const CreatePost = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return; // prevent multiple clicks

    setLoading(true);

    const formData = new FormData(e.target);

    try {
      const res = await axios.post(
        "http://localhost:3000/create-post",
        formData
      );
      alert("Post Created Successfully");
      e.target.reset();
      navigate("/post");
    } catch (err) {
      console.log(err);
      alert("Error creating post");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-md bg-white shadow-xl rounded-2xl p-6">
        <h1 className="text-2xl font-semibold text-center mb-6 text-gray-800">
          Create Post
        </h1>

        <form className="space-y-5" onSubmit={handleSubmit}>
          {/* Image Upload */}
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-2">
              Upload Image
            </label>
            <input
              type="file"
              name="img"
              accept="image/*"
              required
              disabled={loading}
              className="w-full text-sm border border-gray-300 rounded-lg p-2 file:mr-3 file:py-2 file:px-4 file:border-0 file:rounded-lg file:bg-black file:text-white hover:file:bg-gray-800 cursor-pointer disabled:opacity-50"
            />
          </div>

          {/* Caption */}
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-2">
              Caption
            </label>
            <input
              type="text"
              name="caption"
              placeholder="Write something..."
              required
              disabled={loading}
              className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-black disabled:opacity-50"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-black text-white py-3 rounded-lg font-medium hover:bg-gray-900 transition duration-200 disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            {loading ? "Uploading..." : "Submit Post"}
          </button>
        </form>
      </div>

      {/* Loading Overlay */}
      {loading && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center">
          <div className="bg-white px-6 py-4 rounded-xl shadow-lg text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-4 border-black border-t-transparent mx-auto mb-3"></div>
            <p className="text-sm text-gray-700">Uploading post...</p>
          </div>
        </div>
      )}
    </section>
  );
};

export default CreatePost;
