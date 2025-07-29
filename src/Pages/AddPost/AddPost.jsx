import React, { useContext, useEffect, useState } from 'react';
import Select from 'react-select';
import { AuthContext } from '../../Shared/JoinWebsite/Provider/AuthProvider';
import useAxiosSecure from '../../Shared/Hooks/useAxiosSecure';
import Swal from 'sweetalert2'; // Import SweetAlert2

const TAG_OPTIONS = [
  { value: 'climate', label: 'Climate' },
  { value: 'sustainability', label: 'Sustainability' },
  { value: 'energy', label: 'Energy' },
  { value: 'policy', label: 'Policy' },
  { value: 'plastic', label: 'Plastic' },
  { value: 'recycle', label: 'Recycle' },
  { value: 'eco', label: 'Eco' },
];

const AddPost = () => {
  const { user, token } = useContext(AuthContext);
  const [postCount, setPostCount] = useState(0);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    tags: [],
    postImage: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const axiosSecure = useAxiosSecure();

  useEffect(() => {
    if (user?.uid) {
      fetchUserPostCount();
    }
  }, [user]);

  const fetchUserPostCount = async () => {
    try {
      const res = await axiosSecure.get(`/posts/user/${user.uid}?limit=10`);
      setPostCount(res.data.length);
    } catch (err) {
      console.error('Failed to fetch post count:', err);
      setError('Failed to load your post count');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsSubmitting(true);

    const { title, description, tags, postImage } = formData;

    if (!title || !description || !tags.length || !postImage) {
      setError('All fields are required');
      setIsSubmitting(false);
      return;
    }

    const newPost = {
      title,
      description,
      tags: tags.map((t) => t.value),
      postImage,
      author: {
        name: user.displayName || 'Anonymous',
        email: user.email,
        authorImage: user.photoURL,
      },
      authorId: user.uid,
      upVote: 0,
      downVote: 0,
      createdAt: new Date().toISOString(),
    };

    try {
      await axiosSecure.post('/posts', newPost, {
        headers: { Authorization: `Bearer ${token}` },
      });
      // SweetAlert2 success message
      Swal.fire({
        icon: 'success',
        title: 'Post Created Successfully!',
        text: 'Your post has been added to the forum.',
      });
      setFormData({ title: '', description: '', tags: [], postImage: '' });
      fetchUserPostCount();
    } catch (err) {
      console.error('Error adding post:', err);
      // SweetAlert2 error message
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        text: err.response?.data?.message || 'Failed to add post',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!user || !user.accessToken) {
    return (
      <div className="text-center mt-20 text-gray-500 text-lg font-medium">
        Loading user info...
      </div>
    );
  }

  if (postCount >= 5) {
    return (
      <div className="text-center mt-20 max-w-xl mx-auto p-8 bg-white border border-red-200 rounded-xl shadow-md">
        <h2 className="text-2xl font-bold text-red-600 mb-2">Post Limit Reached</h2>
        <p className="text-gray-600 mb-4">
          You've reached your post limit of 5. Upgrade to continue contributing to the forum.
        </p>
        <a href="/membership">
          <button className="bg-yellow-500 hover:bg-yellow-600 text-white px-6 py-2 rounded-full font-semibold transition duration-200">
            Become a Member
          </button>
        </a>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto mt-14 px-6">
      <div className="bg-white border border-gray-200 rounded-xl shadow-lg p-8">
        <h2 className="text-3xl font-bold text-center text-green-700 mb-8">Create a New Post</h2>

        {error && (
          <div className="mb-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="text-sm font-medium text-gray-700">Author Name</label>
              <input
                type="text"
                disabled
                value={user.displayName || 'Anonymous'}
                className="w-full bg-gray-100 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700">Author Email</label>
              <input
                type="email"
                disabled
                value={user.email || ''}
                className="w-full bg-gray-100 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
              />
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700">Post Title*</label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="Write an impactful title..."
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
              required
            />
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700">Post Description*</label>
            <textarea
              rows="6"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Share your thoughts with the community..."
              className="w-full px-4 py-2 border rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-green-400"
              required
            />
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700 mb-1 block">Tags*</label>
            <Select
              isMulti
              options={TAG_OPTIONS}
              value={formData.tags}
              onChange={(selected) => setFormData({ ...formData, tags: selected })}
              className="react-select-container"
              classNamePrefix="react-select"
              required
            />
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700">Post Image URL*</label>
            <input
              type="url"
              value={formData.postImage}
              onChange={(e) => setFormData({ ...formData, postImage: e.target.value })}
              placeholder="https://example.com/your-image.jpg"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
              required
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className={`w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-lg shadow transition ${
              isSubmitting ? 'opacity-50 cursor-not-allowed' : ''
            }`}
          >
            {isSubmitting ? 'Submitting...' : 'Submit Post'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddPost;
