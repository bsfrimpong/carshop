import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Save, ArrowLeft, Plus, Trash2 } from 'lucide-react';
import { addCar } from '../../services/Products';

const AddCar = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  const [carData, setCarData] = useState({
    make: 'BYD',
    model: '',
    year: '',
    price: '',
    oldPrice: '',
    mileage: '',
    transmission: 'Single-Speed Automatic',
    color: '',
    condition: 'New',
    vin: '',
    batteryCapacity: '',
    range: '',
    chargingTime: '',
    doors: '4',
    seats: '5',
    drivetrain: 'FWD',
    sku: '',
    category: 'sedan',
    imageUrl: '',
    images: [],
    features: [],
    description: '',
    location: '',
    availability: 'Available',
    isNew: true,
    isFeatured: false,
    efficiency: '',
    fuelType: 'Electric'
  });

  const [newFeature, setNewFeature] = useState('');
  const [newImage, setNewImage] = useState('');

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setCarData({
      ...carData,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const handleAddFeature = () => {
    if (newFeature.trim() && !carData.features.includes(newFeature.trim())) {
      setCarData({
        ...carData,
        features: [...carData.features, newFeature.trim()]
      });
      setNewFeature('');
    }
  };

  const handleRemoveFeature = (index) => {
    setCarData({
      ...carData,
      features: carData.features.filter((_, i) => i !== index)
    });
  };

  const handleAddImage = () => {
    if (newImage.trim() && !carData.images.includes(newImage.trim())) {
      setCarData({
        ...carData,
        images: [...carData.images, newImage.trim()]
      });
      setNewImage('');
    }
  };

  const handleRemoveImage = (index) => {
    const updatedImages = carData.images.filter((_, i) => i !== index);
    setCarData({
      ...carData,
      images: updatedImages,
      // Update main imageUrl if we removed the first image
      imageUrl: index === 0 && updatedImages.length > 0 ? updatedImages[0] : carData.imageUrl
    });
  };

  const generateSKU = () => {
    if (carData.model && carData.year) {
      const brandCode = carData.make.substring(0, 3).toUpperCase();
      const modelCode = carData.model.substring(0, 3).toUpperCase();
      const yearCode = carData.year.toString().slice(-2);
      const randomCode = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
      
      setCarData({
        ...carData,
        sku: `${brandCode}-${modelCode}-${yearCode}${randomCode}`
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      // Convert numeric fields to numbers
      const formattedData = {
        ...carData,
        price: parseFloat(carData.price),
        oldPrice: carData.oldPrice ? parseFloat(carData.oldPrice) : null,
        year: parseInt(carData.year, 10),
        mileage: parseInt(carData.mileage, 10),
        doors: parseInt(carData.doors, 10),
        seats: parseInt(carData.seats, 10),
        stockQuantity: 1, // Cars are unique, so stock is always 1
        // Set main image URL to first image if not set
        imageUrl: carData.imageUrl || (carData.images.length > 0 ? carData.images[0] : '')
      };

      const newCar = await addCar(formattedData);
      navigate('/admin/inventory');
    } catch (err) {
      console.error('Failed to add car:', err);
      setError('Failed to add vehicle. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Global Holdings vehicle brands and models
  const vehicleBrands = {
    'BYD': ['Atto 3', 'Dolphin', 'Seal', 'Tang', 'Han EV', 'Song Plus EV', 'Yuan Plus', 'Qin Plus EV', 'e6', 'T3'],
    'Tesla': ['Model 3', 'Model Y', 'Model S', 'Model X'],
    'Mercedes-Benz': ['EQA', 'EQB', 'EQC', 'EQS', 'EQE'],
    'BMW': ['i3', 'i4', 'iX', 'iX3', 'i7'],
    'Toyota': ['BZ4X', 'Prius Prime', 'RAV4 Prime'],
    'Honda': ['E:NS1', 'E:NP1'],
    'Volkswagen': ['ID.3', 'ID.4', 'ID.6'],
    'Audi': ['e-tron', 'e-tron GT', 'Q4 e-tron'],
    'Other': ['Custom Model']
  };

  const categories = ['sedan', 'suv', 'hatchback', 'crossover', 'mpv', 'coupe'];
  const transmissions = ['Single-Speed Automatic', 'Dual-Motor AWD', 'CVT'];
  const conditions = ['New', 'Demo', 'Pre-Owned', 'Certified Pre-Owned'];
  const drivetrains = ['FWD', 'RWD', 'AWD'];
  const availabilityOptions = ['Available', 'Sold', 'Reserved', 'In Transit'];
  const locations = ['Accra Flagship', 'Kumasi Center', 'Takoradi Hub', 'Tamale Office', 'East Legon Depot', 'Airport City Branch'];

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-white">Add New Vehicle</h1>
            <p className="text-gray-300 mt-1">Add a new vehicle to Global Holdings inventory</p>
          </div>
          <button
            onClick={() => navigate('/admin/inventory')}
            className="inline-flex items-center px-4 py-2 border-2 border-gray-600 rounded-md text-white hover:bg-white hover:text-black transition-all"
          >
            <ArrowLeft className="h-5 w-5 mr-1" />
            Back to Inventory
          </button>
        </div>

        {error && (
          <div className="mb-6 bg-gray-900 border-l-4 border-red-500 text-red-300 p-4">
            <p>{error}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="bg-gray-900 border border-gray-700 shadow-2xl rounded-lg overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-700">
            <h2 className="text-lg font-medium text-white">Vehicle Information</h2>
            <p className="text-sm text-gray-400 mt-1">Enter details for the new vehicle</p>
          </div>

          <div className="px-6 py-4">
            {/* Basic Vehicle Info */}
            <div className="mb-8">
              <h3 className="text-lg font-medium text-white mb-4">Basic Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label htmlFor="make" className="block text-sm font-medium text-gray-300">
                    Make *
                  </label>
                  <select
                    id="make"
                    name="make"
                    value={carData.make}
                    onChange={handleChange}
                    className="mt-1 block w-full border border-gray-600 rounded-md shadow-sm py-2 px-3 bg-black text-white focus:outline-none focus:ring-2 focus:ring-white focus:border-white"
                    required
                  >
                    {Object.keys(vehicleBrands).map((brand) => (
                      <option key={brand} value={brand}>{brand}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="model" className="block text-sm font-medium text-gray-300">
                    Model *
                  </label>
                  <select
                    id="model"
                    name="model"
                    value={carData.model}
                    onChange={handleChange}
                    className="mt-1 block w-full border border-gray-600 rounded-md shadow-sm py-2 px-3 bg-black text-white focus:outline-none focus:ring-2 focus:ring-white focus:border-white"
                    required
                  >
                    <option value="">Select Model</option>
                    {vehicleBrands[carData.make]?.map((model) => (
                      <option key={model} value={model}>{model}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="year" className="block text-sm font-medium text-gray-300">
                    Year *
                  </label>
                  <input
                    type="number"
                    id="year"
                    name="year"
                    min="2020"
                    max="2025"
                    value={carData.year}
                    onChange={handleChange}
                    className="mt-1 block w-full border border-gray-600 rounded-md shadow-sm py-2 px-3 bg-black text-white focus:outline-none focus:ring-2 focus:ring-white focus:border-white"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="price" className="block text-sm font-medium text-gray-300">
                    Price ($) *
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    id="price"
                    name="price"
                    value={carData.price}
                    onChange={handleChange}
                    className="mt-1 block w-full border border-gray-600 rounded-md shadow-sm py-2 px-3 bg-black text-white focus:outline-none focus:ring-2 focus:ring-white focus:border-white"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="oldPrice" className="block text-sm font-medium text-gray-300">
                    Old Price ($)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    id="oldPrice"
                    name="oldPrice"
                    value={carData.oldPrice}
                    onChange={handleChange}
                    className="mt-1 block w-full border border-gray-600 rounded-md shadow-sm py-2 px-3 bg-black text-white focus:outline-none focus:ring-2 focus:ring-white focus:border-white"
                  />
                </div>

                <div>
                  <label htmlFor="mileage" className="block text-sm font-medium text-gray-300">
                    Mileage *
                  </label>
                  <input
                    type="number"
                    min="0"
                    id="mileage"
                    name="mileage"
                    value={carData.mileage}
                    onChange={handleChange}
                    className="mt-1 block w-full border border-gray-600 rounded-md shadow-sm py-2 px-3 bg-black text-white focus:outline-none focus:ring-2 focus:ring-white focus:border-white"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Electric Vehicle Specifications */}
            <div className="mb-8 border-t border-gray-700 pt-6">
              <h3 className="text-lg font-medium text-white mb-4">Electric Vehicle Specifications</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label htmlFor="batteryCapacity" className="block text-sm font-medium text-gray-300">
                    Battery Capacity (kWh)
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    id="batteryCapacity"
                    name="batteryCapacity"
                    value={carData.batteryCapacity}
                    onChange={handleChange}
                    placeholder="e.g., 60.5"
                    className="mt-1 block w-full border border-gray-600 rounded-md shadow-sm py-2 px-3 bg-black text-white focus:outline-none focus:ring-2 focus:ring-white focus:border-white"
                  />
                </div>

                <div>
                  <label htmlFor="range" className="block text-sm font-medium text-gray-300">
                    Range (km)
                  </label>
                  <input
                    type="number"
                    id="range"
                    name="range"
                    value={carData.range}
                    onChange={handleChange}
                    placeholder="e.g., 420"
                    className="mt-1 block w-full border border-gray-600 rounded-md shadow-sm py-2 px-3 bg-black text-white focus:outline-none focus:ring-2 focus:ring-white focus:border-white"
                  />
                </div>

                <div>
                  <label htmlFor="chargingTime" className="block text-sm font-medium text-gray-300">
                    Charging Time (DC Fast)
                  </label>
                  <input
                    type="text"
                    id="chargingTime"
                    name="chargingTime"
                    value={carData.chargingTime}
                    onChange={handleChange}
                    placeholder="e.g., 30 min (10-80%)"
                    className="mt-1 block w-full border border-gray-600 rounded-md shadow-sm py-2 px-3 bg-black text-white focus:outline-none focus:ring-2 focus:ring-white focus:border-white"
                  />
                </div>

                <div>
                  <label htmlFor="efficiency" className="block text-sm font-medium text-gray-300">
                    Energy Efficiency
                  </label>
                  <input
                    type="text"
                    id="efficiency"
                    name="efficiency"
                    value={carData.efficiency}
                    onChange={handleChange}
                    placeholder="e.g., 13.9 kWh/100km"
                    className="mt-1 block w-full border border-gray-600 rounded-md shadow-sm py-2 px-3 bg-black text-white focus:outline-none focus:ring-2 focus:ring-white focus:border-white"
                  />
                </div>

                <div>
                  <label htmlFor="transmission" className="block text-sm font-medium text-gray-300">
                    Drivetrain *
                  </label>
                  <select
                    id="transmission"
                    name="transmission"
                    value={carData.transmission}
                    onChange={handleChange}
                    className="mt-1 block w-full border border-gray-600 rounded-md shadow-sm py-2 px-3 bg-black text-white focus:outline-none focus:ring-2 focus:ring-white focus:border-white"
                    required
                  >
                    {transmissions.map((trans) => (
                      <option key={trans} value={trans}>{trans}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="drivetrain" className="block text-sm font-medium text-gray-300">
                    Drive Type *
                  </label>
                  <select
                    id="drivetrain"
                    name="drivetrain"
                    value={carData.drivetrain}
                    onChange={handleChange}
                    className="mt-1 block w-full border border-gray-600 rounded-md shadow-sm py-2 px-3 bg-black text-white focus:outline-none focus:ring-2 focus:ring-white focus:border-white"
                    required
                  >
                    {drivetrains.map((drive) => (
                      <option key={drive} value={drive}>{drive}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
{/* Physical Specifications */}
<div className="mb-8 border-t border-gray-700 pt-6">
<h3 className="text-lg font-medium text-white mb-4">Physical Specifications</h3>
<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
  <div>
    <label htmlFor="condition" className="block text-sm font-medium text-gray-300">
      Condition *
    </label>
    <select
      id="condition"
      name="condition"
      value={carData.condition}
      onChange={handleChange}
      className="mt-1 block w-full border border-gray-600 rounded-md shadow-sm py-2 px-3 bg-black text-white focus:outline-none focus:ring-2 focus:ring-white focus:border-white"
      required
    >
      {conditions.map((condition) => (
        <option key={condition} value={condition}>{condition}</option>
      ))}
    </select>
  </div>

  <div>
    <label htmlFor="color" className="block text-sm font-medium text-gray-300">
      Color *
    </label>
    <input
      type="text"
      id="color"
      name="color"
      value={carData.color}
      onChange={handleChange}
      className="mt-1 block w-full border border-gray-600 rounded-md shadow-sm py-2 px-3 bg-black text-white focus:outline-none focus:ring-2 focus:ring-white focus:border-white"
      required
    />
  </div>

  <div>
    <label htmlFor="category" className="block text-sm font-medium text-gray-300">
      Category *
    </label>
    <select
      id="category"
      name="category"
      value={carData.category}
      onChange={handleChange}
      className="mt-1 block w-full border border-gray-600 rounded-md shadow-sm py-2 px-3 bg-black text-white focus:outline-none focus:ring-2 focus:ring-white focus:border-white"
      required
    >
      {categories.map((category) => (
        <option key={category} value={category}>
          {category.charAt(0).toUpperCase() + category.slice(1)}
        </option>
      ))}
    </select>
  </div>

  <div>
    <label htmlFor="doors" className="block text-sm font-medium text-gray-300">
      Doors *
    </label>
    <select
      id="doors"
      name="doors"
      value={carData.doors}
      onChange={handleChange}
      className="mt-1 block w-full border border-gray-600 rounded-md shadow-sm py-2 px-3 bg-black text-white focus:outline-none focus:ring-2 focus:ring-white focus:border-white"
      required
    >
      <option value="2">2 Doors</option>
      <option value="4">4 Doors</option>
      <option value="5">5 Doors</option>
    </select>
  </div>

  <div>
    <label htmlFor="seats" className="block text-sm font-medium text-gray-300">
      Seats *
    </label>
    <select
      id="seats"
      name="seats"
      value={carData.seats}
      onChange={handleChange}
      className="mt-1 block w-full border border-gray-600 rounded-md shadow-sm py-2 px-3 bg-black text-white focus:outline-none focus:ring-2 focus:ring-white focus:border-white"
      required
    >
      <option value="2">2 Seats</option>
      <option value="4">4 Seats</option>
      <option value="5">5 Seats</option>
      <option value="7">7 Seats</option>
      <option value="8">8 Seats</option>
    </select>
  </div>
</div>
</div>

{/* Identification & Location */}
<div className="mb-8 border-t border-gray-700 pt-6">
<h3 className="text-lg font-medium text-white mb-4">Identification & Location</h3>
<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
  <div>
    <label htmlFor="vin" className="block text-sm font-medium text-gray-300">
      VIN *
    </label>
    <input
      type="text"
      id="vin"
      name="vin"
      value={carData.vin}
      onChange={handleChange}
      className="mt-1 block w-full border border-gray-600 rounded-md shadow-sm py-2 px-3 bg-black text-white focus:outline-none focus:ring-2 focus:ring-white focus:border-white"
      required
    />
  </div>

  <div>
    <label htmlFor="sku" className="block text-sm font-medium text-gray-300">
      SKU *
    </label>
    <div className="mt-1 flex">
      <input
        type="text"
        id="sku"
        name="sku"
        value={carData.sku}
        onChange={handleChange}
        className="block w-full border border-gray-600 rounded-l-md shadow-sm py-2 px-3 bg-black text-white focus:outline-none focus:ring-2 focus:ring-white focus:border-white"
        required
      />
      <button
        type="button"
        onClick={generateSKU}
        className="px-3 py-2 border border-l-0 border-gray-600 bg-gray-800 text-white rounded-r-md hover:bg-white hover:text-black transition-all text-sm"
      >
        Generate
      </button>
    </div>
  </div>

  <div>
    <label htmlFor="location" className="block text-sm font-medium text-gray-300">
      Location *
    </label>
    <select
      id="location"
      name="location"
      value={carData.location}
      onChange={handleChange}
      className="mt-1 block w-full border border-gray-600 rounded-md shadow-sm py-2 px-3 bg-black text-white focus:outline-none focus:ring-2 focus:ring-white focus:border-white"
      required
    >
      <option value="">Select Location</option>
      {locations.map((location) => (
        <option key={location} value={location}>{location}</option>
      ))}
    </select>
  </div>

  <div>
    <label htmlFor="availability" className="block text-sm font-medium text-gray-300">
      Availability *
    </label>
    <select
      id="availability"
      name="availability"
      value={carData.availability}
      onChange={handleChange}
      className="mt-1 block w-full border border-gray-600 rounded-md shadow-sm py-2 px-3 bg-black text-white focus:outline-none focus:ring-2 focus:ring-white focus:border-white"
      required
    >
      {availabilityOptions.map((option) => (
        <option key={option} value={option}>{option}</option>
      ))}
    </select>
  </div>
</div>
</div>

{/* Description */}
<div className="mb-8 border-t border-gray-700 pt-6">
<div>
  <label htmlFor="description" className="block text-sm font-medium text-gray-300">
    Description *
  </label>
  <textarea
    id="description"
    name="description"
    rows="4"
    value={carData.description}
    onChange={handleChange}
    placeholder="Describe the vehicle's features, condition, and unique selling points..."
    className="mt-1 block w-full border border-gray-600 rounded-md shadow-sm py-2 px-3 bg-black text-white focus:outline-none focus:ring-2 focus:ring-white focus:border-white"
    required
  ></textarea>
</div>
</div>

{/* Features */}
<div className="mb-8 border-t border-gray-700 pt-6">
<h3 className="text-lg font-medium text-white mb-4">Features</h3>
<div className="flex gap-2 mb-4">
  <input
    type="text"
    value={newFeature}
    onChange={(e) => setNewFeature(e.target.value)}
    placeholder="Add a feature (e.g., Panoramic Sunroof)"
    className="flex-1 border border-gray-600 rounded-md shadow-sm py-2 px-3 bg-black text-white focus:outline-none focus:ring-2 focus:ring-white focus:border-white"
    onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddFeature())}
  />
  <button
    type="button"
    onClick={handleAddFeature}
    className="inline-flex items-center px-4 py-2 border-2 border-white rounded-md text-white bg-transparent hover:bg-white hover:text-black transition-all"
  >
    <Plus className="h-4 w-4" />
  </button>
</div>
<div className="flex flex-wrap gap-2">
  {carData.features.map((feature, index) => (
    <span
      key={index}
      className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-900 text-blue-300 border border-blue-700"
    >
      {feature}
      <button
        type="button"
        onClick={() => handleRemoveFeature(index)}
        className="ml-2 text-blue-300 hover:text-blue-100"
      >
        <Trash2 className="h-3 w-3" />
      </button>
    </span>
  ))}
</div>
</div>

{/* Images */}
<div className="mb-8 border-t border-gray-700 pt-6">
<h3 className="text-lg font-medium text-white mb-4">Images</h3>

<div className="mb-4">
  <label htmlFor="imageUrl" className="block text-sm font-medium text-gray-300">
    Main Image URL
  </label>
  <input
    type="text"
    id="imageUrl"
    name="imageUrl"
    value={carData.imageUrl}
    onChange={handleChange}
    placeholder="Primary vehicle image URL"
    className="mt-1 block w-full border border-gray-600 rounded-md shadow-sm py-2 px-3 bg-black text-white focus:outline-none focus:ring-2 focus:ring-white focus:border-white"
  />
</div>

<div>
  <label className="block text-sm font-medium text-gray-300 mb-2">
    Additional Images
  </label>
  <div className="flex gap-2 mb-4">
    <input
      type="text"
      value={newImage}
      onChange={(e) => setNewImage(e.target.value)}
      placeholder="Add additional image URL"
      className="flex-1 border border-gray-600 rounded-md shadow-sm py-2 px-3 bg-black text-white focus:outline-none focus:ring-2 focus:ring-white focus:border-white"
      onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddImage())}
    />
    <button
      type="button"
      onClick={handleAddImage}
      className="inline-flex items-center px-4 py-2 border-2 border-white rounded-md text-white bg-transparent hover:bg-white hover:text-black transition-all"
    >
      <Plus className="h-4 w-4" />
    </button>
  </div>
  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
    {carData.images.map((image, index) => (
      <div key={index} className="relative">
        <img
          src={image}
          alt={`Vehicle image ${index + 1}`}
          className="w-full h-24 object-cover rounded-md border border-gray-600"
        />
        <button
          type="button"
          onClick={() => handleRemoveImage(index)}
          className="absolute -top-2 -right-2 bg-red-600 text-white rounded-full p-1 hover:bg-red-700"
        >
          <Trash2 className="h-3 w-3" />
        </button>
      </div>
    ))}
  </div>
</div>
</div>

{/* Additional Options */}
<div className="mb-8 border-t border-gray-700 pt-6">
<h3 className="text-lg font-medium text-white mb-4">Additional Options</h3>
<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
  <div>
    <div className="flex items-center">
      <input
        type="checkbox"
        id="isNew"
        name="isNew"
        checked={carData.isNew}
        onChange={handleChange}
        className="h-4 w-4 text-white focus:ring-white border-gray-600 rounded bg-black"
      />
      <label htmlFor="isNew" className="ml-2 block text-sm text-gray-300">
        Mark as New
      </label>
    </div>
  </div>

  <div>
    <div className="flex items-center">
      <input
        type="checkbox"
        id="isFeatured"
        name="isFeatured"
        checked={carData.isFeatured}
        onChange={handleChange}
        className="h-4 w-4 text-white focus:ring-white border-gray-600 rounded bg-black"
      />
      <label htmlFor="isFeatured" className="ml-2 block text-sm text-gray-300">
        Feature on Homepage
      </label>
    </div>
  </div>
</div>
</div>

{/* Form Actions */}
<div className="mt-8 flex justify-end space-x-3 border-t border-gray-700 pt-6">
<button
  type="button"
  onClick={() => navigate('/admin/inventory')}
  className="inline-flex items-center px-4 py-2 border-2 border-gray-600 rounded-md text-white hover:bg-white hover:text-black transition-all"
>
  Cancel
</button>
<button
  type="submit"
  disabled={loading}
  className={`inline-flex items-center px-4 py-2 border-2 border-white rounded-md text-black bg-white hover:bg-black hover:text-white transition-all ${
    loading ? 'opacity-50 cursor-not-allowed' : ''
  }`}
>
  {loading ? (
    <>
      <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-current" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
      </svg>
      Adding Vehicle...
    </>
  ) : (
    <>
      <Save className="h-4 w-4 mr-2" />
      Add Vehicle
    </>
  )}
</button>
</div>
</div>
</form>
</div>
</div>
);
};

export default AddCar;