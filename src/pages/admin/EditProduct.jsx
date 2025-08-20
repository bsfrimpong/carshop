import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Save, ArrowLeft, Plus, Trash2 } from 'lucide-react';
import { getCarById, updateCar } from '../../services/Products';

const EditCar = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);
  
  const [carData, setCarData] = useState({
    make: '',
    model: '',
    year: '',
    price: '',
    oldPrice: '',
    mileage: '',
    fuelType: '',
    transmission: '',
    color: '',
    condition: '',
    vin: '',
    engineSize: '',
    doors: '',
    seats: '',
    drivetrain: '',
    sku: '',
    category: '',
    imageUrl: '',
    images: [],
    features: [],
    description: '',
    location: '',
    availability: '',
    isNew: false,
    isFeatured: false,
    mpg: ''
  });

  const [newFeature, setNewFeature] = useState('');
  const [newImage, setNewImage] = useState('');

  useEffect(() => {
    const loadCar = async () => {
      try {
        const car = await getCarById(id);
        setCarData({
          ...car,
          price: car.price.toString(),
          oldPrice: car.oldPrice ? car.oldPrice.toString() : '',
          year: car.year.toString(),
          mileage: car.mileage.toString(),
          doors: car.doors.toString(),
          seats: car.seats.toString(),
          images: car.images || [],
          features: car.features || []
        });
      } catch (err) {
        console.error('Failed to load car:', err);
        setError('Failed to load car. Please try again.');
      } finally {
        setLoading(false);
      }
    };
    
    loadCar();
  }, [id]);
  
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
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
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
        // Set main image URL to first image if not set
        imageUrl: carData.imageUrl || (carData.images.length > 0 ? carData.images[0] : '')
      };
      
      await updateCar(id, formattedData);
      navigate('/admin/car-inventory');
    } catch (err) {
      console.error('Failed to update car:', err);
      setError('Failed to update car. Please try again.');
    } finally {
      setSaving(false);
    }
  };
  
  const makes = [
    'Toyota', 'Honda', 'Nissan', 'Hyundai', 'Mazda', 'Subaru', 'Ford', 
    'Volkswagen', 'Kia', 'Chevrolet', 'BMW', 'Mercedes-Benz', 'Audi', 'Other'
  ];

  const categories = ['sedan', 'suv', 'truck', 'wagon', 'coupe', 'convertible', 'hatchback'];
  const fuelTypes = ['Gasoline', 'Hybrid', 'Electric', 'Diesel'];
  const transmissions = ['Automatic', 'Manual', 'CVT'];
  const conditions = ['New', 'Used', 'Certified Pre-Owned'];
  const drivetrains = ['FWD', 'RWD', 'AWD', '4WD'];
  const availabilityOptions = ['Available', 'Sold', 'Reserved', 'Maintenance'];
  const locations = ['Accra', 'Kumasi', 'Takoradi', 'Tamale', 'Cape Coast', 'Sunyani'];
  
  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }
  
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-6 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">Edit Car</h1>
        <button
          onClick={() => navigate('/admin/car-inventory')}
          className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
        >
          <ArrowLeft className="h-5 w-5 mr-1" />
          Back to Inventory
        </button>
      </div>
      
      {error && (
        <div className="mb-6 bg-red-100 border-l-4 border-red-500 text-red-700 p-4">
          <p>{error}</p>
        </div>
      )}
      
      <form onSubmit={handleSubmit} className="bg-white shadow-md rounded-lg overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-medium text-gray-900">Car Information</h2>
        </div>
        
        <div className="px-6 py-4">
          {/* Basic Car Info */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div>
              <label htmlFor="make" className="block text-sm font-medium text-gray-700">
                Make *
              </label>
              <select
                id="make"
                name="make"
                value={carData.make}
                onChange={handleChange}
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                required
              >
                <option value="">Select Make</option>
                {makes.map((make) => (
                  <option key={make} value={make}>{make}</option>
                ))}
              </select>
            </div>
            
            <div>
              <label htmlFor="model" className="block text-sm font-medium text-gray-700">
                Model *
              </label>
              <input
                type="text"
                id="model"
                name="model"
                value={carData.model}
                onChange={handleChange}
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                required
              />
            </div>
            
            <div>
              <label htmlFor="year" className="block text-sm font-medium text-gray-700">
                Year *
              </label>
              <input
                type="number"
                id="year"
                name="year"
                min="1990"
                max="2025"
                value={carData.year}
                onChange={handleChange}
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                required
              />
            </div>
            
            <div>
              <label htmlFor="price" className="block text-sm font-medium text-gray-700">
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
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                required
              />
            </div>
            
            <div>
              <label htmlFor="oldPrice" className="block text-sm font-medium text-gray-700">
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
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            
            <div>
              <label htmlFor="mileage" className="block text-sm font-medium text-gray-700">
                Mileage *
              </label>
              <input
                type="number"
                min="0"
                id="mileage"
                name="mileage"
                value={carData.mileage}
                onChange={handleChange}
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                required
              />
            </div>
            
            <div>
              <label htmlFor="condition" className="block text-sm font-medium text-gray-700">
                Condition *
              </label>
              <select
                id="condition"
                name="condition"
                value={carData.condition}
                onChange={handleChange}
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                required
              >
                <option value="">Select Condition</option>
                {conditions.map((condition) => (
                  <option key={condition} value={condition}>{condition}</option>
                ))}
              </select>
            </div>
            
            <div>
              <label htmlFor="color" className="block text-sm font-medium text-gray-700">
                Color *
              </label>
              <input
                type="text"
                id="color"
                name="color"
                value={carData.color}
                onChange={handleChange}
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                required
              />
            </div>
            
            <div>
              <label htmlFor="fuelType" className="block text-sm font-medium text-gray-700">
                Fuel Type *
              </label>
              <select
                id="fuelType"
                name="fuelType"
                value={carData.fuelType}
                onChange={handleChange}
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                required
              >
                <option value="">Select Fuel Type</option>
                {fuelTypes.map((fuel) => (
                  <option key={fuel} value={fuel}>{fuel}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Technical Details */}
          <div className="border-t border-gray-200 pt-6 mb-8">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Technical Details</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label htmlFor="transmission" className="block text-sm font-medium text-gray-700">
                  Transmission *
                </label>
                <select
                  id="transmission"
                  name="transmission"
                  value={carData.transmission}
                  onChange={handleChange}
                  className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  required
                >
                  <option value="">Select Transmission</option>
                  {transmissions.map((trans) => (
                    <option key={trans} value={trans}>{trans}</option>
                  ))}
                </select>
              </div>
              
              <div>
                <label htmlFor="drivetrain" className="block text-sm font-medium text-gray-700">
                  Drivetrain *
                </label>
                <select
                  id="drivetrain"
                  name="drivetrain"
                  value={carData.drivetrain}
                  onChange={handleChange}
                  className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  required
                >
                  <option value="">Select Drivetrain</option>
                  {drivetrains.map((drive) => (
                    <option key={drive} value={drive}>{drive}</option>
                  ))}
                </select>
              </div>
              
              <div>
                <label htmlFor="engineSize" className="block text-sm font-medium text-gray-700">
                  Engine Size
                </label>
                <input
                  type="text"
                  id="engineSize"
                  name="engineSize"
                  placeholder="e.g., 2.5L"
                  value={carData.engineSize}
                  onChange={handleChange}
                  className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              
              <div>
                <label htmlFor="doors" className="block text-sm font-medium text-gray-700">
                  Doors *
                </label>
                <input
                  type="number"
                  id="doors"
                  name="doors"
                  min="2"
                  max="5"
                  value={carData.doors}
                  onChange={handleChange}
                  className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  required
                />
              </div>
              
              <div>
                <label htmlFor="seats" className="block text-sm font-medium text-gray-700">
                  Seats *
                </label>
                <input
                  type="number"
                  id="seats"
                  name="seats"
                  min="2"
                  max="8"
                  value={carData.seats}
                  onChange={handleChange}
                  className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  required
                />
              </div>
              
              <div>
                <label htmlFor="mpg" className="block text-sm font-medium text-gray-700">
                  MPG
                </label>
                <input
                  type="text"
                  id="mpg"
                  name="mpg"
                  placeholder="e.g., 25/35 city/highway"
                  value={carData.mpg}
                  onChange={handleChange}
                  className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>
          </div>

          {/* Identification & Location */}
          <div className="border-t border-gray-200 pt-6 mb-8">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Identification & Location</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="vin" className="block text-sm font-medium text-gray-700">
                  VIN *
                </label>
                <input
                  type="text"
                  id="vin"
                  name="vin"
                  value={carData.vin}
                  onChange={handleChange}
                  className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  required
                />
              </div>
              
              <div>
                <label htmlFor="sku" className="block text-sm font-medium text-gray-700">
                  SKU *
                </label>
                <input
                  type="text"
                  id="sku"
                  name="sku"
                  value={carData.sku}
                  onChange={handleChange}
                  className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  required
                />
              </div>
              
              <div>
                <label htmlFor="category" className="block text-sm font-medium text-gray-700">
                  Category *
                </label>
                <select
                  id="category"
                  name="category"
                  value={carData.category}
                  onChange={handleChange}
                  className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  required
                >
                  <option value="">Select Category</option>
                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {category.charAt(0).toUpperCase() + category.slice(1)}
                    </option>
                  ))}
                </select>
              </div>
              
              <div>
                <label htmlFor="location" className="block text-sm font-medium text-gray-700">
                  Location *
                </label>
                <select
                  id="location"
                  name="location"
                  value={carData.location}
                  onChange={handleChange}
                  className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  required
                >
                  <option value="">Select Location</option>
                  {locations.map((location) => (
                    <option key={location} value={location}>{location}</option>
                  ))}
                </select>
              </div>
              
              <div className="md:col-span-2">
                <label htmlFor="availability" className="block text-sm font-medium text-gray-700">
                  Availability *
                </label>
                <select
                  id="availability"
                  name="availability"
                  value={carData.availability}
                  onChange={handleChange}
                  className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  required
                >
                  <option value="">Select Availability</option>
                  {availabilityOptions.map((option) => (
                    <option key={option} value={option}>{option}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="border-t border-gray-200 pt-6 mb-8">
            <div>
              <label htmlFor="description" className="block text-sm font-medium text-gray-700">
                Description *
              </label>
              <textarea
                id="description"
                name="description"
                rows="4"
                value={carData.description}
                onChange={handleChange}
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                required
              ></textarea>
            </div>
          </div>

          {/* Features */}
          <div className="border-t border-gray-200 pt-6 mb-8">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Features</h3>
            <div className="flex gap-2 mb-4">
              <input
                type="text"
                value={newFeature}
                onChange={(e) => setNewFeature(e.target.value)}
                placeholder="Add a feature"
                className="flex-1 border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddFeature())}
              />
              <button
                type="button"
                onClick={handleAddFeature}
                className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {carData.features.map((feature, index) => (
                <span
                  key={index}
                  className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800"
                >
                  {feature}
                  <button
                    type="button"
                    onClick={() => handleRemoveFeature(index)}
                    className="ml-2 text-blue-600 hover:text-blue-800"
                  >
                    <Trash2 className="h-3 w-3" />
                  </button>
                </span>
              ))}
            </div>
          </div>

          {/* Images */}
          <div className="border-t border-gray-200 pt-6 mb-8">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Images</h3>
            
            <div>
              <label htmlFor="imageUrl" className="block text-sm font-medium text-gray-700">
                Main Image URL
              </label>
              <input
                type="text"
                id="imageUrl"
                name="imageUrl"
                value={carData.imageUrl}
                onChange={handleChange}
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            <div className="mt-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Additional Images
              </label>
              <div className="flex gap-2 mb-4">
                <input
                  type="text"
                  value={newImage}
                  onChange={(e) => setNewImage(e.target.value)}
                  placeholder="Add image URL"
                  className="flex-1 border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddImage())}
                />
                <button
                  type="button"
                  onClick={handleAddImage}
                  className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {carData.images.map((image, index) => (
                  <div key={index} className="relative">
                    <img
                      src={image}
                      alt={`Car image ${index + 1}`}
                      className="w-full h-24 object-cover rounded-md border"
                    />
                    <button
                      type="button"
                      onClick={() => handleRemoveImage(index)}
                      className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600"
                    >
                      <Trash2 className="h-3 w-3" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Checkboxes */}
          <div className="border-t border-gray-200 pt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="isNew"
                  name="isNew"
                  checked={carData.isNew}
                  onChange={handleChange}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <label htmlFor="isNew" className="ml-2 block text-sm text-gray-900">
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
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <label htmlFor="isFeatured" className="ml-2 block text-sm text-gray-900">
                  Feature on Homepage
                </label>
              </div>
            </div>
          </div>
          
          <div className="mt-8 flex justify-end">
            <button
              type="button"
              onClick={() => navigate('/admin/car-inventory')}
              className="mr-3 inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className={`inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 ${
                saving ? 'opacity-50 cursor-not-allowed' : ''
              }`}
            >
              {saving ? (
                <>
                  <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Saving...
                </>
              ) : (
                <>
                  <Save className="h-4 w-4 mr-2" />
                  Update Car
                </>
              )}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default EditCar;