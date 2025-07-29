import React, { useEffect, useState, useContext } from 'react';
import { AuthContext } from '../../Shared/JoinWebsite/Provider/AuthProvider';
import Swal from 'sweetalert2';
import useAxiosSecure from '../../Shared/Hooks/useAxiosSecure';  
import { FaTrash, FaComments, FaEye, FaArrowUp, FaArrowDown, FaEdit } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router';

const MyPosts = () => {
  const { user, token } = useContext(AuthContext);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const axiosSecure = useAxiosSecure(); 

  // Fetch user's posts
  useEffect(() => {
    if (user?.uid) {
      fetchPosts();
    }
  }, [user]);

  const fetchPosts = async () => {
    try {
      setLoading(true);
      const response = await axiosSecure.get(`/posts/user/${user.uid}`); // Use axiosSecure here

      if (Array.isArray(response.data)) {
        setPosts(response.data);
      } else {
        setError('Invalid response format');
        setPosts([]);
      }
    } catch (err) {
      console.error("Failed to fetch posts:", err);
      setError('Failed to fetch posts');
      setPosts([]);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (postId) => {
    try {
      const confirmation = await Swal.fire({
        title: 'Are you sure?',
        text: 'This post will be deleted permanently!',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#d33',
        cancelButtonColor: '#3085d6',
        confirmButtonText: 'Yes, delete it!',
        cancelButtonText: 'Cancel',
      });

      if (confirmation.isConfirmed) {
        console.log('Deleting post with ID:', postId);

        const response = await axiosSecure.delete(`/posts/${postId}`); // Use axiosSecure here

        console.log('Delete Response:', response);

        if (response.data.success) {
          Swal.fire({
            title: 'Deleted!',
            text: 'Your post has been deleted.',
            icon: 'success',
            timer: 1500,
            showConfirmButton: false
          });

          setPosts(posts.filter(post => post._id !== postId));
        } else {
          throw new Error(response.data.message || 'Failed to delete post');
        }
      }
    } catch (err) {
      console.error('Error deleting post:', err);
      Swal.fire({
        title: 'Error!',
        text: err.response?.data?.message || err.message || 'Failed to delete post',
        icon: 'error',
        timer: 1500
      });
    }
  };

  const handleViewPost = (postId) => {
    navigate(`/post/${postId}`);
  };

  const handleViewComments = (postId) => {
    navigate(`/comments/${postId}`);
  };

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  const getVoteDifference = (post) => {
    return (post.upVote || 0) - (post.downVote || 0);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-green-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 mx-auto max-w-3xl mt-8">
        <p>{error}</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-3xl font-bold text-gray-800 mb-6 border-b pb-2">My Posts</h2>
        
        {posts.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-gray-500 text-lg mb-4">You haven't created any posts yet</div>
            <button 
              onClick={() => navigate('/dashboard/addPost')}
              className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg transition duration-200"
            >
              Create Your First Post
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Title</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Votes</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {posts.map((post) => (
                  <tr key={post._id} className="hover:bg-gray-50 transition duration-150">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">{post.title}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-500">{formatDate(post.createdAt)}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-semibold ${
                          getVoteDifference(post) > 0 
                            ? 'bg-green-100 text-green-800' 
                            : getVoteDifference(post) < 0 
                              ? 'bg-red-100 text-red-800' 
                              : 'bg-gray-100 text-gray-800'
                        }`}>
                          {getVoteDifference(post)}
                        </span>
                        <div className="ml-2 flex space-x-1">
                          <span className="text-green-600 text-sm flex items-center">
                            <FaArrowUp className="mr-1" /> {post.upVote || 0}
                          </span>
                          <span className="text-red-600 text-sm flex items-center">
                            <FaArrowDown className="mr-1" /> {post.downVote || 0}
                          </span>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex space-x-2">
                        <button
                          onClick={() => handleViewPost(post._id)}
                          className="text-blue-600 hover:text-blue-900 flex items-center"
                          title="View Post"
                        >
                          <FaEye className="mr-1" /> View
                        </button>
                        <button
                          onClick={() => handleViewComments(post._id)}
                          className="text-indigo-600 hover:text-indigo-900 flex items-center"
                          title="View Comments"
                        >
                          <FaComments className="mr-1" /> Comments
                        </button>
                        <button
                          onClick={() => handleDelete(post._id)}
                          className="text-red-600 hover:text-red-900 flex items-center"
                          title="Delete Post"
                        >
                          <FaTrash className="mr-1" /> Delete
                        </button>
                        <button className='text-green-600 hover:bg-green-700'>
                          <Link to={`/dashboard/editPost/${post._id}`} className='flex items-center'>
                          <FaEdit/>Edit
                          </Link>
                          
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default MyPosts;
