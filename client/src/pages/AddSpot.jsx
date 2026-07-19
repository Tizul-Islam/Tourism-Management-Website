import React, { useContext, useState } from 'react';
import { AuthContext } from '../context/AuthProvider';
import axios from 'axios';
import Swal from 'sweetalert2';

const AddSpot = () => {
  const { user } = useContext(AuthContext);
  const [loading, setLoading] = useState(false);

  const handleAddSpot = async (e) => {
    e.preventDefault();
    setLoading(true);

    const form = e.target;
    const newSpot = {
      image: form.image.value,
      tourists_spot_name: form.tourists_spot_name.value,
      country_Name: form.country_Name.value,
      location: form.location.value,
      short_description: form.short_description.value,
      average_cost: parseInt(form.average_cost.value),
      seasonality: form.seasonality.value,
      travel_time: form.travel_time.value,
      totalVisitorsPerYear: parseInt(form.totalVisitorsPerYear.value),
      userEmail: user.email,
      userName: user.displayName,
    };

    try {
      const response = await axios.post('https://server-inky-mu-57.vercel.app/api/spots', newSpot);
      if (response.data._id) {
        Swal.fire({
          title: 'Success!',
          text: 'Tourist Spot Added Successfully!',
          icon: 'success',
          confirmButtonColor: '#10b981',
          confirmButtonText: 'Great!'
        });
        form.reset();
      }
    } catch (error) {
      Swal.fire({
        title: 'Error!',
        text: 'Failed to add tourist spot',
        icon: 'error',
        confirmButtonColor: '#ef4444',
        confirmButtonText: 'Try Again'
      });
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-80px)] bg-white py-16 px-4">
      <div className="container mx-auto max-w-3xl">
        <div className="mb-10 text-center md:text-left">
          <span className="text-bolt-green font-bold text-xs tracking-widest uppercase mb-2 block">CONTRIBUTE</span>
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-3">Add a Tourist Spot</h1>
          <p className="text-gray-500">Share a hidden gem from Bangladesh with fellow travelers.</p>
        </div>

        <div className="bg-white rounded-3xl p-8 md:p-10 border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
          <form onSubmit={handleAddSpot} className="flex flex-col gap-6">
            
            {/* Image URL */}
            <div className="flex flex-col gap-2">
              <label className="text-xs font-semibold text-gray-500">Image URL *</label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                </span>
                <input type="url" name="image" placeholder="https://..." className="w-full h-11 border border-gray-200 rounded-lg pl-12 pr-4 text-sm text-gray-800 focus:outline-none focus:border-bolt-green transition-colors bg-white" required />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <label className="text-xs font-semibold text-gray-500">Spot Name *</label>
                <input type="text" name="tourists_spot_name" placeholder="e.g. Jaflong" className="w-full h-11 border border-gray-200 rounded-lg px-4 text-sm text-gray-800 focus:outline-none focus:border-bolt-green transition-colors bg-white" required />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-xs font-semibold text-gray-500">Country *</label>
                <input type="text" name="country_Name" value="Bangladesh" readOnly className="w-full h-11 border border-gray-200 rounded-lg px-4 text-sm text-gray-800 bg-gray-50 cursor-not-allowed" />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <label className="text-xs font-semibold text-gray-500">Location *</label>
                <input type="text" name="location" placeholder="e.g. Sylhet" className="w-full h-11 border border-gray-200 rounded-lg px-4 text-sm text-gray-800 focus:outline-none focus:border-bolt-green transition-colors bg-white" required />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-xs font-semibold text-gray-500">Average Cost (USD) *</label>
                <input type="number" name="average_cost" placeholder="120" className="w-full h-11 border border-gray-200 rounded-lg px-4 text-sm text-gray-800 focus:outline-none focus:border-bolt-green transition-colors bg-white" required />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <label className="text-xs font-semibold text-gray-500">Seasonality *</label>
                <input type="text" name="seasonality" placeholder="Winter (Nov-Feb)" className="w-full h-11 border border-gray-200 rounded-lg px-4 text-sm text-gray-800 focus:outline-none focus:border-bolt-green transition-colors bg-white" required />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-xs font-semibold text-gray-500">Travel Time *</label>
                <input type="text" name="travel_time" placeholder="e.g. 2-3 days" className="w-full h-11 border border-gray-200 rounded-lg px-4 text-sm text-gray-800 focus:outline-none focus:border-bolt-green transition-colors bg-white" required />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <label className="text-xs font-semibold text-gray-500">Visitors Per Year *</label>
                <input type="number" name="totalVisitorsPerYear" placeholder="50000" className="w-full h-11 border border-gray-200 rounded-lg px-4 text-sm text-gray-800 focus:outline-none focus:border-bolt-green transition-colors bg-white" required />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-xs font-semibold text-gray-500">Description *</label>
              <textarea name="short_description" rows="4" placeholder="Describe what makes this spot special..." className="w-full border border-gray-200 rounded-lg p-4 text-sm text-gray-800 focus:outline-none focus:border-bolt-green transition-colors bg-white resize-none" required></textarea>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-gray-100">
              <div className="flex flex-col gap-2">
                <label className="text-xs font-semibold text-gray-500">User Email</label>
                <input type="email" value={user?.email || ''} readOnly className="w-full h-11 text-sm text-gray-500 bg-transparent outline-none border-none p-0 cursor-default" />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-xs font-semibold text-gray-500">User Name</label>
                <input type="text" value={user?.displayName || ''} readOnly className="w-full h-11 text-sm text-gray-500 bg-transparent outline-none border-none p-0 cursor-default" />
              </div>
            </div>

            <button type="submit" disabled={loading} className="w-full h-12 bg-bolt-green hover:bg-[#1f7c50] text-white rounded-xl font-bold tracking-wide shadow-md transition-all mt-4 flex items-center justify-center gap-2">
              {loading ? (
                <span className="loading loading-spinner loading-sm"></span>
              ) : (
                <>
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 13h6m-3-3v6m5 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                  Add Tourist Spot
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddSpot;
