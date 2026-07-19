import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import Swal from 'sweetalert2';
import { ArrowLeft, Save } from 'lucide-react';

const UpdateSpot = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [spot, setSpot] = useState(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    const fetchSpot = async () => {
      try {
        const response = await axios.get(`https://server-inky-mu-57.vercel.app/api/spots/${id}`);
        setSpot(response.data);
      } catch (error) {
        Swal.fire({
          title: 'Error!',
          text: 'Failed to load spot data.',
          icon: 'error',
          confirmButtonColor: '#ef4444'
        });
      } finally {
        setLoading(false);
      }
    };
    fetchSpot();
  }, [id]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    setUpdating(true);
    const form = e.target;

    const updatedData = {
      image: form.image.value,
      tourists_spot_name: form.tourists_spot_name.value,
      country_Name: form.country_Name.value,
      location: form.location.value,
      short_description: form.short_description.value,
      average_cost: parseInt(form.average_cost.value),
      seasonality: form.seasonality.value,
      travel_time: form.travel_time.value,
      totalVisitorsPerYear: parseInt(form.totalVisitorsPerYear.value),
    };

    try {
      await axios.put(`https://server-inky-mu-57.vercel.app/api/spots/${id}`, updatedData);
      Swal.fire({
        title: 'Success!',
        text: 'Spot updated successfully!',
        icon: 'success',
        confirmButtonColor: '#10b981',
        confirmButtonText: 'Great!'
      });
      navigate('/my-list');
    } catch (error) {
      Swal.fire({
        title: 'Error!',
        text: 'Failed to update spot.',
        icon: 'error',
        confirmButtonColor: '#ef4444',
        confirmButtonText: 'Try Again'
      });
    } finally {
      setUpdating(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[calc(100vh-80px)]">
        <span className="loading loading-spinner loading-lg text-bolt-green"></span>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-[calc(100vh-80px)] py-12">
      <div className="container mx-auto px-4 lg:px-8 max-w-4xl">
        
        {/* Header Section */}
        <div className="mb-8 max-w-2xl mx-auto">
          <button 
            onClick={() => navigate(-1)} 
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-8 font-medium transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Back
          </button>
          
          <span className="text-bolt-green font-bold tracking-[0.2em] uppercase text-xs mb-2 block">EDIT</span>
          <h1 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-3">Update Tourist Spot</h1>
          <p className="text-gray-500 text-sm md:text-base">Make changes and save to update this destination.</p>
        </div>

        {/* Form Card */}
        <div className="bg-[#81998e] rounded-3xl p-6 md:p-10 shadow-lg max-w-2xl mx-auto border border-black/5">
          <form onSubmit={handleUpdate} className="space-y-6">
            
            <div className="form-control">
              <label className="label pb-1"><span className="text-xs font-medium text-[#1e2924] opacity-80">Image URL</span></label>
              <input type="text" name="image" defaultValue={spot.image} className="w-full bg-white text-gray-800 text-sm rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-bolt-green/50 border-none" required />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="form-control">
                <label className="label pb-1"><span className="text-xs font-medium text-[#1e2924] opacity-80">Spot Name</span></label>
                <input type="text" name="tourists_spot_name" defaultValue={spot.tourists_spot_name} className="w-full bg-white text-gray-800 text-sm rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-bolt-green/50 border-none" required />
              </div>

              <div className="form-control">
                <label className="label pb-1"><span className="text-xs font-medium text-[#1e2924] opacity-80">Country</span></label>
                <input type="text" name="country_Name" defaultValue={spot.country_Name || 'Bangladesh'} className="w-full bg-white text-gray-800 text-sm rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-bolt-green/50 border-none" required />
              </div>

              <div className="form-control">
                <label className="label pb-1"><span className="text-xs font-medium text-[#1e2924] opacity-80">Location</span></label>
                <input type="text" name="location" defaultValue={spot.location} className="w-full bg-white text-gray-800 text-sm rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-bolt-green/50 border-none" required />
              </div>

              <div className="form-control">
                <label className="label pb-1"><span className="text-xs font-medium text-[#1e2924] opacity-80">Average Cost (USD)</span></label>
                <input type="number" name="average_cost" defaultValue={spot.average_cost} className="w-full bg-white text-gray-800 text-sm rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-bolt-green/50 border-none" required />
              </div>

              <div className="form-control">
                <label className="label pb-1"><span className="text-xs font-medium text-[#1e2924] opacity-80">Seasonality</span></label>
                <input type="text" name="seasonality" defaultValue={spot.seasonality} className="w-full bg-white text-gray-800 text-sm rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-bolt-green/50 border-none" required />
              </div>

              <div className="form-control">
                <label className="label pb-1"><span className="text-xs font-medium text-[#1e2924] opacity-80">Travel Time</span></label>
                <input type="text" name="travel_time" defaultValue={spot.travel_time} className="w-full bg-white text-gray-800 text-sm rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-bolt-green/50 border-none" required />
              </div>

              <div className="form-control md:col-span-2">
                <label className="label pb-1"><span className="text-xs font-medium text-[#1e2924] opacity-80">Visitors Per Year</span></label>
                <input type="number" name="totalVisitorsPerYear" defaultValue={spot.totalVisitorsPerYear} className="w-full bg-white text-gray-800 text-sm rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-bolt-green/50 border-none" required />
              </div>

              <div className="form-control md:col-span-2">
                <label className="label pb-1"><span className="text-xs font-medium text-[#1e2924] opacity-80">Description</span></label>
                <textarea name="short_description" defaultValue={spot.short_description} className="w-full bg-white text-gray-800 text-sm rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-bolt-green/50 border-none h-28 resize-none" required></textarea>
              </div>
            </div>

            <button type="submit" disabled={updating} className="w-full bg-bolt-green hover:bg-[#1f7c50] text-white font-bold text-sm py-4 rounded-xl flex justify-center items-center gap-2 transition-colors mt-4">
              {updating ? <span className="loading loading-spinner loading-sm"></span> : <><Save className="w-4 h-4" /> Update Spot</>}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default UpdateSpot;
