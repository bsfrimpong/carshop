import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Edit, Trash2, PlusCircle, Search, RefreshCw, AlertTriangle, Check, X, Car, Calendar, Gauge } from 'lucide-react';
import { getAllCars, deleteCar, updateCarAvailability } from '../../services/Products';

const Inventory = () => {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortField, setSortField] = useState('make');
  const [sortDirection, setSortDirection] = useState('asc');
  const [showSoldOnly, setShowSoldOnly] = useState(false);
  const [editingAvailability, setEditingAvailability] = useState(null);
  const [availabilityValue, setAvailabilityValue] = useState('');

  useEffect(() => {
    loadCars();
  }, []);

  const loadCars = async () => {
    setLoading(true);
    try {
      const data = await getAllCars();
      setCars(data);
    } catch (err) {
      console.error('Failed to load cars:', err);
      setError('Failed to load car inventory. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this car?')) {
      try {
        await deleteCar(id);
        setCars(cars.filter(car => car.id !== id));
      } catch (err) {
        console.error('Failed to delete car:', err);
        alert('Failed to delete car. Please try again.');
      }
    }
  };

  const handleAvailabilityEdit = (car) => {
    setEditingAvailability(car.id);
    setAvailabilityValue(car.availability);
  };

  const handleAvailabilityUpdate = async (id) => {
    try {
      if (!availabilityValue || availabilityValue.trim() === '') {
        alert('Please select a valid availability status.');
        return;
      }

      await updateCarAvailability(id, availabilityValue);
      setCars(cars.map(car => 
        car.id === id ? { ...car, availability: availabilityValue, stockQuantity: availabilityValue === 'Sold' ? 0 : 1 } : car
      ));
      setEditingAvailability(null);
    } catch (err) {
      console.error('Failed to update availability:', err);
      alert('Failed to update availability. Please try again.');
    }
  };

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const getSortIcon = (field) => {
    if (sortField !== field) return null;
    return sortDirection === 'asc' ? '↑' : '↓';
  };

  const filteredCars = cars
    .filter(car => {
      const matchesSearch = 
        car.make.toLowerCase().includes(searchTerm.toLowerCase()) ||
        car.model.toLowerCase().includes(searchTerm.toLowerCase()) ||
        car.sku.toLowerCase().includes(searchTerm.toLowerCase()) ||
        car.vin.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesSoldFilter = !showSoldOnly || car.availability === 'Sold';
      return matchesSearch && matchesSoldFilter;
    })
    .sort((a, b) => {
      if (sortField === 'price' || sortField === 'year' || sortField === 'mileage') {
        return sortDirection === 'asc' 
          ? a[sortField] - b[sortField] 
          : b[sortField] - a[sortField];
      } else {
        return sortDirection === 'asc'
          ? a[sortField].localeCompare(b[sortField])
          : b[sortField].localeCompare(a[sortField]);
      }
    });

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">
          <strong className="font-bold">Error!</strong>
          <span className="block sm:inline"> {error}</span>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Car Inventory Management</h1>
        <div className="flex space-x-2">
          <button
            onClick={loadCars}
            className="inline-flex items-center px-3 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
          >
            <RefreshCw className="h-4 w-4 mr-1" />
            Refresh
          </button>
          <Link
            to="/admin/add-car"
            className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700"
          >
            <PlusCircle className="h-4 w-4 mr-1" />
            Add Car
          </Link>
        </div>
      </div>

      <div className="bg-white shadow-md rounded-lg overflow-hidden">
        <div className="p-4 border-b border-gray-200 bg-gray-50 flex flex-col md:flex-row md:items-center md:justify-between space-y-2 md:space-y-0">
          <div className="relative w-full md:w-64">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by make, model, SKU, or VIN"
              className="pl-10 pr-3 py-2 border border-gray-300 rounded-md w-full focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
          
          <div className="flex items-center">
            <div className="flex items-center mr-4">
              <input
                id="sold-filter"
                type="checkbox"
                checked={showSoldOnly}
                onChange={() => setShowSoldOnly(!showSoldOnly)}
                className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
              />
              <label htmlFor="sold-filter" className="ml-2 text-sm text-gray-700 flex items-center">
                <AlertTriangle className="h-4 w-4 mr-1 text-orange-500" />
                Sold Cars Only
              </label>
            </div>
            
            <span className="text-sm text-gray-500">
              {filteredCars.length} of {cars.length} cars
            </span>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th
                  scope="col"
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer"
                  onClick={() => handleSort('make')}
                >
                  <div className="flex items-center">
                    Vehicle {getSortIcon('make')}
                  </div>
                </th>
                <th
                  scope="col"
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer"
                  onClick={() => handleSort('sku')}
                >
                  <div className="flex items-center">
                    SKU {getSortIcon('sku')}
                  </div>
                </th>
                <th
                  scope="col"
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer"
                  onClick={() => handleSort('year')}
                >
                  <div className="flex items-center">
                    Year {getSortIcon('year')}
                  </div>
                </th>
                <th
                  scope="col"
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer"
                  onClick={() => handleSort('mileage')}
                >
                  <div className="flex items-center">
                    Mileage {getSortIcon('mileage')}
                  </div>
                </th>
                <th
                  scope="col"
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer"
                  onClick={() => handleSort('price')}
                >
                  <div className="flex items-center">
                    Price {getSortIcon('price')}
                  </div>
                </th>
                <th
                  scope="col"
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                >
                  Availability
                </th>
                <th
                  scope="col"
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                >
                  Location
                </th>
                <th
                  scope="col"
                  className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider"
                >
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredCars.map((car) => (
                <tr key={car.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="h-10 w-10 flex-shrink-0">
                        <img
                          className="h-10 w-10 rounded-full object-cover"
                          src={car.imageUrl || "/api/placeholder/40/40"}
                          alt={`${car.year} ${car.make} ${car.model}`}
                        />
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">
                          {car.year} {car.make} {car.model}
                        </div>
                        <div className="text-sm text-gray-500">
                          {car.color} • {car.fuelType}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    <div>
                      <div>{car.sku}</div>
                      <div className="text-xs text-gray-400">VIN: {car.vin.slice(-6)}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center text-sm text-gray-900">
                      <Calendar className="h-4 w-4 mr-1 text-gray-400" />
                      {car.year}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center text-sm text-gray-900">
                      <Gauge className="h-4 w-4 mr-1 text-gray-400" />
                      {car.mileage.toLocaleString()} mi
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    <div>
                      <div className="font-medium">${car.price.toLocaleString()}</div>
                      {car.oldPrice && (
                        <div className="text-xs text-gray-500 line-through">
                          ${car.oldPrice.toLocaleString()}
                        </div>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {editingAvailability === car.id ? (
                      <div className="flex items-center">
                        <select
                          value={availabilityValue}
                          onChange={(e) => setAvailabilityValue(e.target.value)}
                          className="w-32 px-2 py-1 border border-gray-300 rounded mr-2 text-sm"
                        >
                          <option value="Available">Available</option>
                          <option value="Sold">Sold</option>
                          <option value="Reserved">Reserved</option>
                          <option value="Maintenance">Maintenance</option>
                        </select>
                        <button
                          onClick={() => handleAvailabilityUpdate(car.id)}
                          className="text-green-500 hover:text-green-700 mr-1"
                        >
                          <Check className="h-5 w-5" />
                        </button>
                        <button
                          onClick={() => setEditingAvailability(null)}
                          className="text-red-500 hover:text-red-700"
                        >
                          <X className="h-5 w-5" />
                        </button>
                      </div>
                    ) : (
                      <div className="flex items-center">
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            car.availability === 'Available'
                              ? 'bg-green-100 text-green-800'
                              : car.availability === 'Sold'
                              ? 'bg-red-100 text-red-800'
                              : car.availability === 'Reserved'
                              ? 'bg-yellow-100 text-yellow-800'
                              : 'bg-gray-100 text-gray-800'
                          }`}
                        >
                          {car.availability}
                        </span>
                        <button
                          onClick={() => handleAvailabilityEdit(car)}
                          className="ml-2 text-gray-500 hover:text-gray-700"
                        >
                          <Edit className="h-4 w-4" />
                        </button>
                      </div>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {car.location}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <div className="flex justify-end space-x-2">
                      <Link
                        to={`/admin/edit-car/${car.id}`}
                        className="text-indigo-600 hover:text-indigo-900"
                        title="Edit Car"
                      >
                        <Edit className="h-5 w-5" />
                      </Link>
                      <button
                        onClick={() => handleDelete(car.id)}
                        className="text-red-600 hover:text-red-900"
                        title="Delete Car"
                      >
                        <Trash2 className="h-5 w-5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {filteredCars.length === 0 && (
          <div className="py-6 text-center text-gray-500">
            <Car className="h-12 w-12 text-gray-400 mx-auto mb-2" />
            No cars found matching your search criteria.
          </div>
        )}
      </div>
    </div>
  );
};

export default Inventory;