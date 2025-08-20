import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ChevronLeft, Star, StarHalf, AlertTriangle, Calendar, Gauge, Fuel, MapPin, Car, Cog, Eye, Phone } from 'lucide-react';
import { getCarById } from '../services/Products';

const CarDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [car, setCar] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('description');
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const loadCar = async () => {
      try {
        const data = await getCarById(id);
        setCar(data);
      } catch (err) {
        console.error('Failed to load car:', err);
        setError('Car not found or error loading car details.');
      } finally {
        setLoading(false);
      }
    };

    loadCar();
  }, [id]);

  const handleRequestPurchase = () => {
    if (!isAvailable) {
      return;
    }
    
    // Navigate to purchase request page
    navigate(`/purchase-request/${id}`);
  };

  const handleContactSales = () => {
    // In a real app, this could open a contact modal or navigate to contact page
    window.location.href = 'tel:+233123456789';
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (error || !car) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">
          <strong className="font-bold">Error!</strong>
          <span className="block sm:inline"> {error || 'Car not found'}</span>
        </div>
        <div className="mt-4">
          <button
            onClick={() => navigate('/cars')}
            className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700"
          >
            <ChevronLeft className="mr-2 h-5 w-5" />
            Back to Cars
          </button>
        </div>
      </div>
    );
  }

  const isAvailable = car.availability === 'Available';
  const images = car.images && car.images.length > 0 ? car.images : [car.imageUrl];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-4">
        <button
          onClick={() => navigate('/cars')}
          className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200"
        >
          <ChevronLeft className="mr-2 h-5 w-5" />
          Back to Cars
        </button>
      </div>

      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="lg:flex">
          {/* Car Images */}
          <div className="lg:w-1/2">
            <div className="relative">
              <img
                src={images[currentImageIndex] || "/api/placeholder/600/400"}
                alt={`${car.year} ${car.make} ${car.model}`}
                className="w-full h-64 lg:h-96 object-cover"
              />
              
              {/* Image Navigation */}
              {images.length > 1 && (
                <>
                  <button
                    onClick={() => setCurrentImageIndex(currentImageIndex > 0 ? currentImageIndex - 1 : images.length - 1)}
                    className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-70"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    onClick={() => setCurrentImageIndex(currentImageIndex < images.length - 1 ? currentImageIndex + 1 : 0)}
                    className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-70"
                  >
                    <ChevronLeft className="h-5 w-5 transform rotate-180" />
                  </button>
                </>
              )}
              
              {/* Image Indicators */}
              {images.length > 1 && (
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                  {images.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImageIndex(index)}
                      className={`w-2 h-2 rounded-full ${
                        index === currentImageIndex ? 'bg-white' : 'bg-white bg-opacity-50'
                      }`}
                    />
                  ))}
                </div>
              )}
            </div>
            
            {/* Thumbnail Images */}
            {images.length > 1 && (
              <div className="flex space-x-2 p-4 overflow-x-auto">
                {images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`flex-shrink-0 w-16 h-16 rounded-md overflow-hidden border-2 ${
                      index === currentImageIndex ? 'border-blue-500' : 'border-gray-200'
                    }`}
                  >
                    <img src={image} alt={`View ${index + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Car Details */}
          <div className="lg:w-1/2 p-6">
            <div className="flex items-center mb-2">
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                {car.category?.charAt(0).toUpperCase() + car.category?.slice(1)}
              </span>
              
              <span className={`ml-2 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                car.availability === 'Available' 
                  ? 'bg-green-100 text-green-800'
                  : car.availability === 'Sold'
                  ? 'bg-red-100 text-red-800'
                  : 'bg-yellow-100 text-yellow-800'
              }`}>
                {car.availability}
              </span>

              {car.isNew && (
                <span className="ml-2 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                  New
                </span>
              )}
            </div>

            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              {car.year} {car.make} {car.model}
            </h1>

            {/* Mock Reviews */}
            <div className="flex items-center mb-4">
              <div className="flex text-yellow-400">
                <Star className="h-5 w-5 fill-current" />
                <Star className="h-5 w-5 fill-current" />
                <Star className="h-5 w-5 fill-current" />
                <Star className="h-5 w-5 fill-current" />
                <StarHalf className="h-5 w-5 fill-current" />
              </div>
              <span className="ml-2 text-sm text-gray-500">4.5 (12 similar models reviewed)</span>
            </div>

            {/* Price */}
            <div className="mb-6">
              <div className="flex items-center">
                <span className="text-4xl font-bold text-gray-900">
                  ${car.price?.toLocaleString()}
                </span>
                {car.oldPrice && (
                  <span className="ml-3 text-xl text-gray-500 line-through">
                    ${car.oldPrice?.toLocaleString()}
                  </span>
                )}
              </div>
              {car.oldPrice && (
                <div className="mt-1">
                  <span className="text-sm text-green-600 font-medium">
                    Save ${(car.oldPrice - car.price)?.toLocaleString()} ({Math.round((1 - car.price / car.oldPrice) * 100)}%)
                  </span>
                </div>
              )}
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="flex items-center">
                <Calendar className="h-5 w-5 text-gray-400 mr-2" />
                <div>
                  <p className="text-sm text-gray-500">Year</p>
                  <p className="font-semibold">{car.year}</p>
                </div>
              </div>
              <div className="flex items-center">
                <Gauge className="h-5 w-5 text-gray-400 mr-2" />
                <div>
                  <p className="text-sm text-gray-500">Mileage</p>
                  <p className="font-semibold">{car.mileage?.toLocaleString()} mi</p>
                </div>
              </div>
              <div className="flex items-center">
                <Fuel className="h-5 w-5 text-gray-400 mr-2" />
                <div>
                  <p className="text-sm text-gray-500">Fuel Type</p>
                  <p className="font-semibold">{car.fuelType}</p>
                </div>
              </div>
              <div className="flex items-center">
                <MapPin className="h-5 w-5 text-gray-400 mr-2" />
                <div>
                  <p className="text-sm text-gray-500">Location</p>
                  <p className="font-semibold">{car.location}</p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4 mb-6">
              <button
                onClick={handleRequestPurchase}
                disabled={!isAvailable}
                className={`flex-1 flex justify-center items-center px-6 py-3 border border-transparent rounded-md shadow-sm text-base font-medium ${
                  isAvailable
                    ? 'bg-blue-600 text-white hover:bg-blue-700'
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
              >
                <Car className="mr-2 h-5 w-5" />
                {isAvailable ? 'Request to Purchase' : `${car.availability}`}
              </button>
              
              <button
                onClick={handleContactSales}
                className="flex-1 flex justify-center items-center px-6 py-3 border border-blue-600 rounded-md shadow-sm text-base font-medium text-blue-600 bg-white hover:bg-blue-50"
              >
                <Phone className="mr-2 h-5 w-5" />
                Call Sales
              </button>
            </div>

            {!isAvailable && (
              <div className="flex items-start space-x-2 text-sm text-red-600 bg-red-50 p-3 rounded-md">
                <AlertTriangle className="h-5 w-5 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium">This vehicle is not available for purchase.</p>
                  <p>Contact us to be notified when similar vehicles become available.</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Detailed Information Tabs */}
        <div className="border-t border-gray-200">
          <div className="px-6">
            <nav className="-mb-px flex space-x-8">
              <button
                onClick={() => setActiveTab('description')}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'description'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Description
              </button>
              <button
                onClick={() => setActiveTab('specifications')}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'specifications'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Specifications
              </button>
              <button
                onClick={() => setActiveTab('features')}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'features'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Features
              </button>
            </nav>
          </div>

          <div className="px-6 py-6">
            {activeTab === 'description' && (
              <div>
                <p className="text-base text-gray-700 mb-4">
                  {car.description}
                </p>
                <p className="text-base text-gray-700 mb-4">
                  This {car.year} {car.make} {car.model} represents excellent value for professionals seeking reliable transportation. 
                  With {car.mileage?.toLocaleString()} miles and {car.fuelType.toLowerCase()} power, this vehicle offers the perfect 
                  balance of performance and efficiency.
                </p>
                <p className="text-base text-gray-700">
                  All our vehicles undergo comprehensive inspection and come with detailed maintenance records. 
                  We stand behind the quality of every car in our inventory with confidence and pride.
                </p>
              </div>
            )}

            {activeTab === 'specifications' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-gray-900 mb-3">Engine & Performance</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-500">Engine Size:</span>
                      <span className="font-medium">{car.engineSize || 'Contact for details'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Transmission:</span>
                      <span className="font-medium">{car.transmission}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Drivetrain:</span>
                      <span className="font-medium">{car.drivetrain}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Fuel Economy:</span>
                      <span className="font-medium">{car.mpg || 'Contact for details'}</span>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h4 className="font-semibold text-gray-900 mb-3">Vehicle Details</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-500">VIN:</span>
                      <span className="font-medium font-mono">{car.vin}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Color:</span>
                      <span className="font-medium">{car.color}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Doors:</span>
                      <span className="font-medium">{car.doors}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Seating:</span>
                      <span className="font-medium">{car.seats} passengers</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'features' && (
              <div>
                <h4 className="font-semibold text-gray-900 mb-4">Included Features</h4>
                {car.features && car.features.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                    {car.features.map((feature, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                        <span className="text-sm text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-500 italic">Contact us for detailed feature information.</p>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CarDetails;