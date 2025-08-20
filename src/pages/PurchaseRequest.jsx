import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ChevronLeft, Car, Calendar, Gauge, Fuel, MapPin, CheckCircle, AlertCircle, CreditCard, Receipt, Copy } from 'lucide-react';
import { getCarById } from '../services/Products';
import useAuth from '../hooks/useAuth';

const PurchaseRequest = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  
  const [car, setCar] = useState(null);
  const [loading, setLoading] = useState(true);
  const [step, setStep] = useState(1); // 1: Request Details, 2: Bank Details, 3: Transaction Confirmation
  const [requestData, setRequestData] = useState({
    fullName: user?.name || '',
    email: user?.email || '',
    phone: '',
    address: '',
    city: '',
    preferredContactMethod: 'email',
    
    // Vehicle Preferences
    exteriorColor: '',
    interiorColor: '',
    preferredFeatures: [],
    
    // Financing & Trade-in
    financingNeeded: false,
    downPayment: '',
    loanTerm: '',
    hasTradeIn: false,
    tradeInMake: '',
    tradeInModel: '',
    tradeInYear: '',
    
    additionalNotes: ''
  });
  const [transactionCode, setTransactionCode] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  
  // Bank details for payment
  const bankDetails = {
    bankName: 'Global Holdings Bank',
    accountName: 'Global Vehicle Sales Ltd',
    accountNumber: '1234567890',
    routingNumber: '123456789',
    swiftCode: 'GHBGHGHA',
    reference: `VEH-${id}-${Date.now()}`
  };

  useEffect(() => {
    const loadCar = async () => {
      try {
        const data = await getCarById(id);
        setCar(data);
      } catch (err) {
        console.error('Failed to load car:', err);
        setError('Vehicle not found or error loading vehicle details.');
      } finally {
        setLoading(false);
      }
    };

    loadCar();
  }, [id]);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setRequestData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmitRequest = (e) => {
    e.preventDefault();
    
    // Validate required fields
    if (!requestData.fullName || !requestData.email || !requestData.phone) {
      setError('Please fill in all required fields');
      return;
    }
    
    setStep(2);
    setError('');
  };

  const handleProceedToPayment = () => {
    setStep(3);
  };

  const handleTransactionSubmit = async (e) => {
    e.preventDefault();
    
    if (!transactionCode.trim()) {
      setError('Please enter your transaction code');
      return;
    }
    
    setSubmitting(true);
    setError('');
    
    try {
      // In a real app, this would verify the transaction with the bank
      const orderData = {
        vehicleId: car.id,
        customerInfo: requestData,
        transactionCode,
        bankReference: bankDetails.reference,
        amount: car.price,
        timestamp: new Date().toISOString()
      };
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Navigate to success page
      navigate('/purchase-success', { 
        state: { 
          order: orderData, 
          car,
          message: 'Your vehicle purchase request has been submitted successfully!' 
        } 
      });
      
    } catch (err) {
      console.error('Failed to submit transaction:', err);
      setError('Failed to process transaction. Please check your transaction code and try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex justify-center items-center">
        <div className="w-12 h-12 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (error && !car) {
    return (
      <div className="min-h-screen bg-black text-white px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gray-900 border border-red-500 text-red-300 px-4 py-3 rounded relative mb-4">
            <strong className="font-bold">Error!</strong>
            <span className="block sm:inline"> {error}</span>
          </div>
          <button
            onClick={() => navigate('/shop')}
            className="inline-flex items-center px-4 py-2 border-2 border-white rounded-md text-white hover:bg-white hover:text-black transition-all"
          >
            <ChevronLeft className="mr-2 h-5 w-5" />
            Back to Shop
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-6">
          <button
            onClick={() => navigate(`/car/${id}`)}
            className="inline-flex items-center px-4 py-2 border-2 border-gray-600 rounded-md text-white hover:bg-white hover:text-black transition-all mb-4"
          >
            <ChevronLeft className="mr-2 h-5 w-5" />
            Back to Vehicle Details
          </button>
          
          <h1 className="text-3xl font-bold mb-2">Purchase Request</h1>
          <p className="text-gray-300">Request to purchase this vehicle and complete payment</p>
        </div>

        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center">
            <div className={`flex items-center ${step >= 1 ? 'text-white' : 'text-gray-500'}`}>
              <div className={`rounded-full h-10 w-10 flex items-center justify-center border-2 ${step >= 1 ? 'border-white bg-white text-black' : 'border-gray-500'}`}>
                <span className="text-sm font-medium">1</span>
              </div>
              <span className="ml-2 text-sm font-medium">Request Details</span>
            </div>
            
            <div className={`flex-1 h-0.5 mx-4 ${step >= 2 ? 'bg-white' : 'bg-gray-600'}`}></div>
            
            <div className={`flex items-center ${step >= 2 ? 'text-white' : 'text-gray-500'}`}>
              <div className={`rounded-full h-10 w-10 flex items-center justify-center border-2 ${step >= 2 ? 'border-white bg-white text-black' : 'border-gray-500'}`}>
                <span className="text-sm font-medium">2</span>
              </div>
              <span className="ml-2 text-sm font-medium">Payment Details</span>
            </div>
            
            <div className={`flex-1 h-0.5 mx-4 ${step >= 3 ? 'bg-white' : 'bg-gray-600'}`}></div>
            
            <div className={`flex items-center ${step >= 3 ? 'text-white' : 'text-gray-500'}`}>
              <div className={`rounded-full h-10 w-10 flex items-center justify-center border-2 ${step >= 3 ? 'border-white bg-white text-black' : 'border-gray-500'}`}>
                <span className="text-sm font-medium">3</span>
              </div>
              <span className="ml-2 text-sm font-medium">Confirmation</span>
            </div>
          </div>
        </div>

        {error && (
          <div className="mb-6 bg-gray-900 border border-red-500 text-red-300 p-4 rounded">
            <div className="flex items-center">
              <AlertCircle className="h-5 w-5 mr-2" />
              <p>{error}</p>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Step 1: Request Details */}
            {step === 1 && (
              <div className="bg-gray-900 border border-gray-700 rounded-lg p-6">
                <h2 className="text-xl font-bold mb-4">Your Information</h2>
                
                <form onSubmit={handleSubmitRequest} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-1">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="fullName"
                        value={requestData.fullName}
                        onChange={handleInputChange}
                        className="w-full p-3 border border-gray-600 rounded-md bg-black text-white focus:ring-2 focus:ring-white focus:border-white"
                        required
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-1">
                        Email *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={requestData.email}
                        onChange={handleInputChange}
                        className="w-full p-3 border border-gray-600 rounded-md bg-black text-white focus:ring-2 focus:ring-white focus:border-white"
                        required
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-1">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={requestData.phone}
                        onChange={handleInputChange}
                        placeholder="+233 XX XXX XXXX"
                        className="w-full p-3 border border-gray-600 rounded-md bg-black text-white focus:ring-2 focus:ring-white focus:border-white"
                        required
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-1">
                        Preferred Contact
                      </label>
                      <select
                        name="preferredContactMethod"
                        value={requestData.preferredContactMethod}
                        onChange={handleInputChange}
                        className="w-full p-3 border border-gray-600 rounded-md bg-black text-white focus:ring-2 focus:ring-white focus:border-white"
                      >
                        <option value="email">Email</option>
                        <option value="phone">Phone</option>
                        <option value="both">Both</option>
                      </select>
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-1">
                      Address
                    </label>
                    <input
                      type="text"
                      name="address"
                      value={requestData.address}
                      onChange={handleInputChange}
                      className="w-full p-3 border border-gray-600 rounded-md bg-black text-white focus:ring-2 focus:ring-white focus:border-white"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-1">
                      City
                    </label>
                    <input
                      type="text"
                      name="city"
                      value={requestData.city}
                      onChange={handleInputChange}
                      className="w-full p-3 border border-gray-600 rounded-md bg-black text-white focus:ring-2 focus:ring-white focus:border-white"
                    />
                  </div>
                  
                  {/* Vehicle Customization Options */}
                  <div className="border-t border-gray-700 pt-6 mt-6">
                    <h3 className="text-lg font-semibold text-white mb-4">Vehicle Preferences</h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                          Preferred Exterior Color
                        </label>
                        <select
                          name="exteriorColor"
                          value={requestData.exteriorColor}
                          onChange={handleInputChange}
                          className="w-full p-3 border border-gray-600 rounded-md bg-black text-white focus:ring-2 focus:ring-white focus:border-white"
                        >
                          <option value="">Select Color</option>
                          <option value="black">Black</option>
                          <option value="white">White</option>
                          <option value="silver">Silver</option>
                          <option value="gray">Gray</option>
                          <option value="red">Red</option>
                          <option value="blue">Blue</option>
                          <option value="navy">Navy Blue</option>
                          <option value="green">Green</option>
                          <option value="brown">Brown</option>
                          <option value="gold">Gold</option>
                          <option value="burgundy">Burgundy</option>
                          <option value="other">Other (Specify in notes)</option>
                        </select>
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                          Interior Color/Material
                        </label>
                        <select
                          name="interiorColor"
                          value={requestData.interiorColor}
                          onChange={handleInputChange}
                          className="w-full p-3 border border-gray-600 rounded-md bg-black text-white focus:ring-2 focus:ring-white focus:border-white"
                        >
                          <option value="">Select Interior</option>
                          <option value="black-leather">Black Leather</option>
                          <option value="beige-leather">Beige Leather</option>
                          <option value="brown-leather">Brown Leather</option>
                          <option value="gray-leather">Gray Leather</option>
                          <option value="black-fabric">Black Fabric</option>
                          <option value="gray-fabric">Gray Fabric</option>
                          <option value="beige-fabric">Beige Fabric</option>
                          <option value="alcantara">Alcantara</option>
                          <option value="other">Other (Specify in notes)</option>
                        </select>
                      </div>
                    </div>
                    
                    <div className="mt-4">
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        Additional Features/Options
                      </label>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {[
                          { id: 'sunroof', label: 'Sunroof/Panoramic Roof' },
                          { id: 'navigation', label: 'GPS Navigation System' },
                          { id: 'premium-audio', label: 'Premium Audio System' },
                          { id: 'heated-seats', label: 'Heated Seats' },
                          { id: 'cooled-seats', label: 'Ventilated/Cooled Seats' },
                          { id: 'parking-sensors', label: 'Parking Sensors' },
                          { id: 'backup-camera', label: 'Backup Camera' },
                          { id: 'blind-spot', label: 'Blind Spot Monitoring' },
                          { id: 'adaptive-cruise', label: 'Adaptive Cruise Control' },
                          { id: 'keyless-entry', label: 'Keyless Entry/Start' },
                          { id: 'wireless-charging', label: 'Wireless Phone Charging' },
                          { id: 'tinted-windows', label: 'Window Tinting' }
                        ].map((feature) => (
                          <div key={feature.id} className="flex items-center">
                            <input
                              type="checkbox"
                              id={feature.id}
                              name="preferredFeatures"
                              value={feature.id}
                              checked={requestData.preferredFeatures?.includes(feature.id) || false}
                              onChange={(e) => {
                                const features = requestData.preferredFeatures || [];
                                if (e.target.checked) {
                                  setRequestData(prev => ({
                                    ...prev,
                                    preferredFeatures: [...features, feature.id]
                                  }));
                                } else {
                                  setRequestData(prev => ({
                                    ...prev,
                                    preferredFeatures: features.filter(f => f !== feature.id)
                                  }));
                                }
                              }}
                              className="h-4 w-4 text-white focus:ring-white border-gray-600 rounded bg-black"
                            />
                            <label htmlFor={feature.id} className="ml-2 text-sm text-gray-300">
                              {feature.label}
                            </label>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                  
                  {/* Financing and Trade-in */}
                  <div className="border-t border-gray-700 pt-6 mt-6">
                    <h3 className="text-lg font-semibold text-white mb-4">Financing & Trade-in</h3>
                    
                    <div className="space-y-4">
                      <div className="flex items-center">
                        <input
                          type="checkbox"
                          name="financingNeeded"
                          checked={requestData.financingNeeded}
                          onChange={handleInputChange}
                          className="h-4 w-4 text-white focus:ring-white border-gray-600 rounded bg-black"
                        />
                        <label className="ml-2 text-sm text-gray-300">
                          I need financing assistance
                        </label>
                      </div>
                      
                      {requestData.financingNeeded && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 ml-6">
                          <div>
                            <label className="block text-sm font-medium text-gray-300 mb-1">
                              Preferred Down Payment
                            </label>
                            <select
                              name="downPayment"
                              value={requestData.downPayment}
                              onChange={handleInputChange}
                              className="w-full p-3 border border-gray-600 rounded-md bg-black text-white focus:ring-2 focus:ring-white focus:border-white"
                            >
                              <option value="">Select Amount</option>
                              <option value="10">10% (${Math.round(car?.price * 0.1).toLocaleString()})</option>
                              <option value="20">20% (${Math.round(car?.price * 0.2).toLocaleString()})</option>
                              <option value="30">30% (${Math.round(car?.price * 0.3).toLocaleString()})</option>
                              <option value="50">50% (${Math.round(car?.price * 0.5).toLocaleString()})</option>
                              <option value="custom">Custom Amount</option>
                            </select>
                          </div>
                          
                          <div>
                            <label className="block text-sm font-medium text-gray-300 mb-1">
                              Preferred Loan Term
                            </label>
                            <select
                              name="loanTerm"
                              value={requestData.loanTerm}
                              onChange={handleInputChange}
                              className="w-full p-3 border border-gray-600 rounded-md bg-black text-white focus:ring-2 focus:ring-white focus:border-white"
                            >
                              <option value="">Select Term</option>
                              <option value="12">12 months</option>
                              <option value="24">24 months</option>
                              <option value="36">36 months</option>
                              <option value="48">48 months</option>
                              <option value="60">60 months</option>
                              <option value="72">72 months</option>
                            </select>
                          </div>
                        </div>
                      )}
                      
                      <div className="flex items-center">
                        <input
                          type="checkbox"
                          name="hasTradeIn"
                          checked={requestData.hasTradeIn}
                          onChange={handleInputChange}
                          className="h-4 w-4 text-white focus:ring-white border-gray-600 rounded bg-black"
                        />
                        <label className="ml-2 text-sm text-gray-300">
                          I have a vehicle to trade in
                        </label>
                      </div>
                      
                      {requestData.hasTradeIn && (
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 ml-6">
                          <div>
                            <label className="block text-sm font-medium text-gray-300 mb-1">
                              Trade-in Make
                            </label>
                            <input
                              type="text"
                              name="tradeInMake"
                              value={requestData.tradeInMake}
                              onChange={handleInputChange}
                              placeholder="e.g. Toyota"
                              className="w-full p-3 border border-gray-600 rounded-md bg-black text-white focus:ring-2 focus:ring-white focus:border-white"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-300 mb-1">
                              Trade-in Model
                            </label>
                            <input
                              type="text"
                              name="tradeInModel"
                              value={requestData.tradeInModel}
                              onChange={handleInputChange}
                              placeholder="e.g. Camry"
                              className="w-full p-3 border border-gray-600 rounded-md bg-black text-white focus:ring-2 focus:ring-white focus:border-white"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-300 mb-1">
                              Trade-in Year
                            </label>
                            <input
                              type="number"
                              name="tradeInYear"
                              value={requestData.tradeInYear}
                              onChange={handleInputChange}
                              placeholder="2020"
                              className="w-full p-3 border border-gray-600 rounded-md bg-black text-white focus:ring-2 focus:ring-white focus:border-white"
                            />
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-1">
                      Additional Notes & Special Requests
                    </label>
                    <textarea
                      name="additionalNotes"
                      value={requestData.additionalNotes}
                      onChange={handleInputChange}
                      rows={4}
                      className="w-full p-3 border border-gray-600 rounded-md bg-black text-white focus:ring-2 focus:ring-white focus:border-white"
                      placeholder="Any specific requests, custom modifications, delivery preferences, or questions about the vehicle..."
                    />
                  </div>
                  
                  <button
                    type="submit"
                    className="w-full bg-white text-black py-3 px-6 rounded-md hover:bg-gray-200 transition-all font-medium"
                  >
                    Continue to Payment
                  </button>
                </form>
              </div>
            )}

            {/* Step 2: Bank Details */}
            {step === 2 && (
              <div className="bg-gray-900 border border-gray-700 rounded-lg p-6">
                <h2 className="text-xl font-bold mb-4 flex items-center">
                  <CreditCard className="h-6 w-6 mr-2" />
                  Payment Instructions
                </h2>
                
                <div className="mb-6">
                  <div className="bg-black border border-gray-600 rounded-lg p-4 mb-4">
                    <h3 className="font-semibold mb-3 text-white">Bank Transfer Details</h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between items-center">
                        <span className="text-gray-300">Bank Name:</span>
                        <div className="flex items-center">
                          <span className="font-medium text-white">{bankDetails.bankName}</span>
                          <button onClick={() => copyToClipboard(bankDetails.bankName)} className="ml-2 text-gray-400 hover:text-white">
                            <Copy className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-300">Account Name:</span>
                        <div className="flex items-center">
                          <span className="font-medium text-white">{bankDetails.accountName}</span>
                          <button onClick={() => copyToClipboard(bankDetails.accountName)} className="ml-2 text-gray-400 hover:text-white">
                            <Copy className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-300">Account Number:</span>
                        <div className="flex items-center">
                          <span className="font-medium text-white font-mono">{bankDetails.accountNumber}</span>
                          <button onClick={() => copyToClipboard(bankDetails.accountNumber)} className="ml-2 text-gray-400 hover:text-white">
                            <Copy className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-300">SWIFT Code:</span>
                        <div className="flex items-center">
                          <span className="font-medium text-white font-mono">{bankDetails.swiftCode}</span>
                          <button onClick={() => copyToClipboard(bankDetails.swiftCode)} className="ml-2 text-gray-400 hover:text-white">
                            <Copy className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-300">Reference:</span>
                        <div className="flex items-center">
                          <span className="font-medium text-white font-mono">{bankDetails.reference}</span>
                          <button onClick={() => copyToClipboard(bankDetails.reference)} className="ml-2 text-gray-400 hover:text-white">
                            <Copy className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-yellow-900 border border-yellow-600 rounded-lg p-4 mb-4">
                    <h4 className="font-semibold text-yellow-200 mb-2">Important Instructions:</h4>
                    <ul className="text-sm text-yellow-100 space-y-1">
                      <li>• Transfer the exact amount: <strong>${car?.price?.toLocaleString()}</strong></li>
                      <li>• Include the reference number in your transfer</li>
                      <li>• Keep your transaction receipt/confirmation</li>
                      <li>• Enter your transaction code in the next step</li>
                    </ul>
                  </div>
                </div>
                
                <div className="flex space-x-4">
                  <button
                    onClick={() => setStep(1)}
                    className="flex-1 bg-gray-800 text-white py-3 px-6 rounded-md hover:bg-gray-700 transition-all border border-gray-600"
                  >
                    Back
                  </button>
                  <button
                    onClick={handleProceedToPayment}
                    className="flex-1 bg-white text-black py-3 px-6 rounded-md hover:bg-gray-200 transition-all font-medium"
                  >
                    I've Made Payment
                  </button>
                </div>
              </div>
            )}

            {/* Step 3: Transaction Confirmation */}
            {step === 3 && (
              <div className="bg-gray-900 border border-gray-700 rounded-lg p-6">
                <h2 className="text-xl font-bold mb-4 flex items-center">
                  <Receipt className="h-6 w-6 mr-2" />
                  Transaction Confirmation
                </h2>
                
                <form onSubmit={handleTransactionSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-1">
                      Transaction Code / Reference Number *
                    </label>
                    <input
                      type="text"
                      value={transactionCode}
                      onChange={(e) => setTransactionCode(e.target.value)}
                      placeholder="Enter your bank transaction code"
                      className="w-full p-3 border border-gray-600 rounded-md bg-black text-white focus:ring-2 focus:ring-white focus:border-white"
                      required
                    />
                    <p className="text-xs text-gray-400 mt-1">
                      This is usually provided by your bank after completing the transfer
                    </p>
                  </div>
                  
                  <div className="bg-black border border-gray-600 rounded-lg p-4">
                    <h3 className="font-semibold mb-2 text-white">Payment Summary</h3>
                    <div className="space-y-1 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-300">Vehicle:</span>
                        <span className="text-white">{car?.year} {car?.make} {car?.model}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-300">Amount:</span>
                        <span className="text-white font-medium">${car?.price?.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-300">Reference:</span>
                        <span className="text-white font-mono text-xs">{bankDetails.reference}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex space-x-4">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="flex-1 bg-gray-800 text-white py-3 px-6 rounded-md hover:bg-gray-700 transition-all border border-gray-600"
                    >
                      Back
                    </button>
                    <button
                      type="submit"
                      disabled={submitting}
                      className={`flex-1 bg-white text-black py-3 px-6 rounded-md hover:bg-gray-200 transition-all font-medium ${
                        submitting ? 'opacity-50 cursor-not-allowed' : ''
                      }`}
                    >
                      {submitting ? (
                        <>
                          <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-black inline" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                          </svg>
                          Processing...
                        </>
                      ) : (
                        'Complete Purchase'
                      )}
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>

          {/* Vehicle Summary Sidebar */}
          <div className="lg:col-span-1">
            {car && (
              <div className="bg-gray-900 border border-gray-700 rounded-lg p-6 sticky top-8">
                <h3 className="text-lg font-bold mb-4 text-white">Vehicle Summary</h3>
                
                <div className="mb-4">
                  <img
                    src={car.imageUrl || "/api/placeholder/300/200"}
                    alt={`${car.year} ${car.make} ${car.model}`}
                    className="w-full h-32 object-cover rounded-md"
                  />
                </div>
                
                <div className="space-y-3">
                  <div>
                    <h4 className="font-semibold text-white">{car.year} {car.make} {car.model}</h4>
                    <p className="text-sm text-gray-400">{car.category}</p>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="flex items-center text-gray-400">
                      <Calendar className="h-3 w-3 mr-1" />
                      <span>{car.year}</span>
                    </div>
                    <div className="flex items-center text-gray-400">
                      <Gauge className="h-3 w-3 mr-1" />
                      <span>{car.mileage?.toLocaleString()} mi</span>
                    </div>
                    <div className="flex items-center text-gray-400">
                      <Fuel className="h-3 w-3 mr-1" />
                      <span>{car.fuelType}</span>
                    </div>
                    <div className="flex items-center text-gray-400">
                      <MapPin className="h-3 w-3 mr-1" />
                      <span>{car.location}</span>
                    </div>
                  </div>
                  
                  <div className="border-t border-gray-700 pt-3">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-300">Price:</span>
                      <span className="text-xl font-bold text-white">${car.price?.toLocaleString()}</span>
                    </div>
                    {car.oldPrice && (
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-gray-400">Was:</span>
                        <span className="text-gray-500 line-through">${car.oldPrice?.toLocaleString()}</span>
                      </div>
                    )}
                  </div>
                  
                  <div className="border-t border-gray-700 pt-3">
                    <div className={`text-center py-2 px-3 rounded text-sm font-medium ${
                      car.availability === 'Available' 
                        ? 'bg-white text-black' 
                        : 'bg-gray-700 text-gray-300'
                    }`}>
                      {car.availability}
                    </div>
                  </div>
                </div>
                
                {/* Contact Info */}
                <div className="mt-6 border-t border-gray-700 pt-4">
                  <h4 className="font-semibold text-white mb-2">Need Help?</h4>
                  <div className="text-sm text-gray-300 space-y-1">
                    <p>📞 +233 123 456 789</p>
                    <p>✉️ sales@globalholdings.com</p>
                    <p className="text-xs text-gray-400">Mon-Sat: 8:00 AM - 6:00 PM</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PurchaseRequest;