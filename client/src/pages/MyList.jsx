import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../context/AuthProvider';
import axios from 'axios';
import { Link } from 'react-router-dom';
import Swal from 'sweetalert2';
import { Eye, Pencil, Trash2 } from 'lucide-react';

const MyList = () => {
  const { user } = useContext(AuthContext);
  const [spots, setSpots] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user?.email) {
      axios.get(`https://server-inky-mu-57.vercel.app/api/spots/my-list/${user.email}`)
        .then(res => {
          setSpots(res.data);
          setLoading(false);
        })
        .catch(err => {
          console.error(err);
          setLoading(false);
        });
    }
  }, [user]);

  const handleDelete = (id) => {
    Swal.fire({
      title: 'Are you sure?',
      text: "You won't be able to revert this!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#289862',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Yes, delete it!'
    }).then((result) => {
      if (result.isConfirmed) {
        axios.delete(`https://server-inky-mu-57.vercel.app/api/spots/${id}`)
          .then(res => {
            if (res.data.message === 'Spot removed') {
              Swal.fire(
                'Deleted!',
                'Your tourist spot has been deleted.',
                'success'
              );
              setSpots(spots.filter(spot => spot._id !== id));
            }
          })
          .catch(error => {
            Swal.fire(
              'Error!',
              'Failed to delete tourist spot.',
              'error'
            );
          });
      }
    });
  };

  return (
    <div className="bg-white min-h-[calc(100vh-80px)] py-12">
      <div className="container mx-auto px-4 lg:px-8 max-w-7xl">
        
        {/* Header Section */}
        <div className="mb-10 max-w-6xl mx-auto">
          <span className="text-bolt-green font-bold tracking-[0.2em] uppercase text-xs mb-2 block">YOUR CONTRIBUTIONS</span>
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-3">My List</h1>
          <p className="text-gray-500 text-sm md:text-base">Manage the tourist spots you've added.</p>
        </div>

        {loading ? (
          <div className="flex justify-center items-center h-64">
            <span className="loading loading-spinner loading-lg text-bolt-green"></span>
          </div>
        ) : spots.length === 0 ? (
          <div className="bg-[#81998e] rounded-3xl p-16 text-center shadow-lg max-w-6xl mx-auto border border-black/5 text-[#1e2924]">
            <h3 className="text-2xl font-serif font-bold mb-4">No Spots Found</h3>
            <p className="opacity-80 mb-8 max-w-md mx-auto text-sm">You haven't added any tourist spots yet. Start contributing to the community by sharing your favorite places!</p>
            <Link to="/add-spot" className="bg-bolt-green hover:bg-[#1f7c50] text-white px-8 py-3 rounded-xl font-bold shadow-md transition-colors inline-block text-sm">
              Add Your First Spot
            </Link>
          </div>
        ) : (
          <div className="max-w-6xl mx-auto">
            <div className="bg-[#81998e] rounded-3xl shadow-lg border border-black/5 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-[#70877c] text-[#1e2924]">
                      <th className="font-semibold py-5 px-6 text-sm">Spot</th>
                      <th className="font-semibold py-5 px-6 text-sm">Location</th>
                      <th className="font-semibold py-5 px-6 text-sm">Cost</th>
                      <th className="font-semibold py-5 px-6 text-sm">Visitors</th>
                      <th className="font-semibold py-5 px-6 text-sm">Season</th>
                      <th className="font-semibold py-5 px-6 text-sm">Added</th>
                      <th className="font-semibold py-5 px-6 text-sm text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {spots.map((spot) => (
                      <tr key={spot._id} className="border-b border-[#70877c] last:border-0 hover:bg-[#7b9388] transition-colors text-[#1e2924]">
                        <td className="py-4 px-6">
                          <div className="flex items-center space-x-4">
                            <div className="w-10 h-10 rounded-lg overflow-hidden flex-shrink-0 bg-gray-200">
                              <img src={spot.image} alt={spot.tourists_spot_name} className="w-full h-full object-cover" />
                            </div>
                            <div className="font-bold text-sm">{spot.tourists_spot_name}</div>
                          </div>
                        </td>
                        <td className="py-4 px-6 text-sm opacity-90">{spot.location}</td>
                        <td className="py-4 px-6 text-sm font-bold">${spot.average_cost}</td>
                        <td className="py-4 px-6 text-sm opacity-90">{spot.totalVisitorsPerYear}</td>
                        <td className="py-4 px-6 text-sm opacity-90">{spot.seasonality}</td>
                        <td className="py-4 px-6 text-xs opacity-80">
                           {new Date(spot.createdAt || Date.now()).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                        </td>
                        <td className="py-4 px-6 text-right">
                          <div className="flex items-center justify-end gap-3">
                            <Link to={`/spot/${spot._id}`} className="text-[#1e2924] hover:text-white transition-colors" title="View Details">
                              <Eye className="w-4 h-4" />
                            </Link>
                            <Link to={`/update-spot/${spot._id}`} className="text-bolt-green hover:text-white transition-colors" title="Edit Spot">
                              <Pencil className="w-4 h-4" />
                            </Link>
                            <button onClick={() => handleDelete(spot._id)} className="text-red-400 hover:text-red-600 transition-colors" title="Delete Spot">
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MyList;
