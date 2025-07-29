import React, { useContext, useEffect, useState } from 'react';
import Select from 'react-select';
import { useParams, useNavigate } from 'react-router-dom';
import { AuthContext } from '../../Shared/JoinWebsite/Provider/AuthProvider';
import useAxiosSecure from '../../Shared/Hooks/useAxiosSecure';
import Swal from 'sweetalert2';

const TAG_OPTIONS = [
  { value: 'climate', label: 'Climate' },
  { value: 'sustainability', label: 'Sustainability' },
  { value: 'energy', label: 'Energy' },
  { value: 'policy', label: 'Policy' },
  { value: 'plastic', label: 'Plastic' },
  { value: 'recycle', label: 'Recycle' },
  { value: 'eco', label: 'Eco' },
];

const EditPost = () => {
  const { user, token } = useContext(AuthContext);
  const { id } = useParams(); // Post ID from route
  const axiosSecure = useAxiosSecure();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    tags: [],
    postImage: '',
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    fetchPost();
  }, [id]);

  const fetchPost = async () => {
    try {
      const res = await axiosSecure.get(`/posts/${id}`);
      const { title, description, tags, postImage } = res.data;
      setFormData({
        title,
        description,
        tags: tags.map(tag => ({ value: tag, label: tag })),
        postImage,
      });
    } catch (err) {
      console.error('Failed to fetch post:', err);
      setError('Could not load post data.');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsSubmitting(true);

    const { title, description, tags, postImage } = formData;
    if (!title || !description || !tags.length || !postImage) {
      setError('All fields are required.');
      setIsSubmitting(false);
      return;
    }

    const updatedPost = {
      title,
      description,
      tags: tags.map(tag => tag.value),
      postImage,
    };

    try {
      await axiosSecure.patch(`/posts/${id}`, updatedPost, {
        headers: { Authorization: `Bearer ${token}` },
      });

      Swal.fire({
        icon: 'success',
        title: 'Post Updated',
        text: 'Your post has been updated successfully.',
      });

      navigate(`/post/${id}`);
    } catch (err) {
      console.error('Error updating post:', err);
      Swal.fire({
        icon: 'error',
        title: 'Update Failed',
        text: err.response?.data?.message || 'Could not update post.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return <div className="text-center mt-20 text-gray-500">Loading post...</div>;
  }

  return (
    <div className="max-w-4xl mx-auto mt-14 px-6">
      <div className="bg-white border border-gray-200 rounded-xl shadow-lg p-8">
        <h2 className="text-3xl font-bold text-center text-blue-700 mb-8">Edit Post</h2>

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
                className="w-full bg-gray-100 px-4 py-2 border rounded-lg"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700">Author Email</label>
              <input
                type="email"
                disabled
                value={user.email}
                className="w-full bg-gray-100 px-4 py-2 border rounded-lg"
              />
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700">Post Title*</label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full px-4 py-2 border rounded-lg"
              required
            />
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700">Post Description*</label>
            <textarea
              rows="6"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full px-4 py-2 border rounded-lg resize-none"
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
              className="w-full px-4 py-2 border rounded-lg"
              required
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className={`w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg shadow ${
              isSubmitting ? 'opacity-50 cursor-not-allowed' : ''
            }`}
          >
            {isSubmitting ? 'Updating...' : 'Update Post'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default EditPost;
