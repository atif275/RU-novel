import API_HOST from '../config';
import React, { useState, useEffect, useRef } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faDollarSign,
  faEye,
  faChartLine,
  faMousePointer,
  faEdit,
  faTrashAlt,
} from "@fortawesome/free-solid-svg-icons";
import { uploadImageToSupabase } from "../services/uploadService";
import AdContent from "./AdContent";

export const Advertising = () => {
  const [showForm, setShowForm] = useState(false);
  const [imageURL, setImageURL] = useState("");
  const [uploading, setUploading] = useState(false);
  const [ads, setAds] = useState([]); // State for advertisements
  const [submitError, setSubmitError] = useState("");
  const inputRef = useRef();

  const handleShowForm = () => {
    setShowForm(!showForm);
    setSubmitError("");
  };

  const closeForm = () => {
    setShowForm(false);
    setSubmitError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError("");

    const title = inputRef.current?.value?.trim() ?? "";
    if (!title) {
      setSubmitError("Title is required.");
      return;
    }
    if (!imageURL) {
      setSubmitError(
        "Advertisement image is required. Choose a file and wait until you see “Image uploaded.”"
      );
      return;
    }
    try {
      const response = await fetch(`${API_HOST}/api/advertisment`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          title,
          image: imageURL,
        }),
      });

      if (response.ok) {
        await response.json();
        fetchAds(); // Refresh the advertisements list
        closeForm();
      } else {
        const errorData = await response.json();
        setSubmitError(errorData?.message || "Failed to create advertisement.");
      }
    } catch (error) {
      setSubmitError("Network error while creating advertisement.");
    }
  };

  const handleImageChange = async (e) => {
    const image = e.target.files[0];
  
    if (image) {
      try {
        setUploading(true);
        setSubmitError("");
        setImageURL("");
  
        const downloadURL = await uploadImageToSupabase(image, "compaigns");
  
        setImageURL(downloadURL);
      } catch (error) {
        console.error("Upload error:", error);
        setImageURL("");
        setSubmitError(error?.message || "Image upload failed.");
      } finally {
        setUploading(false);
      }
    }
  };

  // Fetch advertisements from the server
  const fetchAds = async () => {
    try {
      const response = await fetch(`${API_HOST}/api/ads`);
      if (response.ok) {
        const data = await response.json();
        setAds(data.ads); // Assuming the response has an 'ads' key
      } else {
        // console.error('Error fetching ads');
      }
    } catch (error) {
      // console.error('Error fetching ads', error);
    }
  };

  // Fetch advertisements on component mount
  useEffect(() => {
    fetchAds();
  }, []);

  return (
    <div className="flex-grow p-4 bg-gray-200">
      <div className="grid grid-cols-4 gap-4 mb-4">
        <div className="bg-white p-4 shadow rounded flex flex-col items-center justify-center space-y-2">
          <FontAwesomeIcon
            icon={faDollarSign}
            className="text-gray-500 text-xl"
          />
          <span className="text-lg">$0.00</span>
          <span className="text-sm text-gray-500">Total Spent to Date</span>
        </div>
        <div className="bg-white p-4 shadow rounded flex flex-col items-center justify-center space-y-2">
          <FontAwesomeIcon icon={faEye} className="text-gray-500 text-xl" />
          <span className="text-lg">0.00</span>
          <span className="text-sm text-gray-500">Total Views</span>
        </div>
        <div className="bg-white p-4 shadow rounded flex flex-col items-center justify-center space-y-2">
          <FontAwesomeIcon
            icon={faChartLine}
            className="text-gray-500 text-xl"
          />
          <span className="text-lg">$0.00</span>
          <span className="text-sm text-gray-500">Average eCPM</span>
        </div>
        <div className="bg-white p-4 shadow rounded flex flex-col items-center justify-center space-y-2">
          <FontAwesomeIcon
            icon={faMousePointer}
            className="text-gray-500 text-xl"
          />
          <span className="text-lg">0.00%</span>
          <span className="text-sm text-gray-500">Overall CTR</span>
        </div>
      </div>
      <div className="bg-white shadow rounded">
        <div className="flex justify-between items-center mb-4 border-b border-gray-300 pb-4 p-4">
          <h2 className="text-lg font-semibold">Your Campaigns</h2>
          {ads.length < 4 && ( // Disable button if there are 4 or more ads
            <button
              className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
              onClick={handleShowForm}
            >
              + New Campaign
            </button>
          )}
        </div>
        <div className="p-4">
                    {ads.length === 0 ? (
                        <div className="text-center p-4">
                            <span>You have no tags</span>
                        </div>
                    ) : (
                        <table className="min-w-full text-sm divide-y divide-gray-200">
                            <thead>
                                <tr>
                                    <th className="bg-gray-50 px-6 py-3 text-left font-medium ">Id</th>
                                    <th className="bg-gray-50 px-6 py-3 text-left font-medium ">Title</th>
                                    <th className="bg-gray-50 px-6 py-3 text-left font-medium ">Advertisements</th>
                                    <th className="bg-gray-50 px-6 py-3 text-left font-medium  ">Actions</th>
                                </tr>
                            </thead>
                            <tbody  className="bg-white divide-y divide-gray-200">
                                {ads.map(ad => (
                                    <AdContent key={ad._id} id={ad.id} title={ad.title} image={ad.image} link = {ad.link} />
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>  
        
      </div>

      {showForm && (
        <div className="fixed inset-0 bg-gray-800 bg-opacity-50 flex justify-center items-center">
          <div className="bg-white p-6 rounded shadow-lg w-1/3">
            <h2 className="text-lg font-semibold mb-4">Add New Advertisement</h2>
            <div className="space-y-4">
              <label className="font-bold">Title:</label>
              <input
                type="text"
                placeholder="title"
                ref={inputRef}
                className="w-full p-2 border mb-2 border-gray-300 rounded"
              />
              <div className="font-bold mt-4">Advertisement:</div>
              <input
                className="form-input w-full border border-gray-300 rounded-r-md ml-2"
                type="file"
                accept=".png,.jpg,.jpeg,.bmp"
                id="AvatarUpload"
                name="avatar"
                onChange={handleImageChange}
              />
              {uploading && (
                <div className="text-sm text-gray-600">Uploading image…</div>
              )}
              {!!imageURL && !uploading && (
                <div className="text-sm text-green-700">Image uploaded.</div>
              )}
              {!!submitError && (
                <div className="text-sm text-red-600">{submitError}</div>
              )}
            </div>
            <div className="flex justify-end space-x-4 mt-4">
              <button
                className="bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded"
                onClick={closeForm}
              >
                Cancel
              </button>
              <button
                className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
                onClick={handleSubmit}
                disabled={uploading}
              >
                Add
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};