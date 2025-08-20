import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, Filter, CheckCircle, XCircle, Clock, Eye, Phone, Mail, Car, Calendar, RefreshCw, Download } from 'lucide-react';

const PurchaseRequestsAdmin = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [showModal, setShowModal] = useState(false);

  // Demo purchase requests data
  const mockRequests = [
    {
      id: 'REQ-001',
      date: '2025-07-21',
      customer: {
        name: 'Dr. Kwame Asante',
        email: 'kwame.asante@email.com',
        phone: '+233 244 123 456',
        address: 'East Legon, Accra',
        preferredContact: 'phone'
      },
      vehicle: {
        id: 'CAR-001',
        year: 2024,
        make: 'BYD',
        model: 'Atto 3',
        price: 45000,
        color: 'white',
        vin: 'BYD2024ATT001'
      },
      preferences: {
        exteriorColor: 'white',
        interiorColor: 'black-leather',
        features: ['sunroof', 'navigation', 'heated-seats']
      },
      financing: {
        needed: true,
        downPayment: '20',
        loanTerm: '48'
      },
      amount: 45000,
      status: 'Payment Verification',
      transactionCode: 'TXN789123',
      bankReference: 'VEH-001-1721568000',
      notes: 'Doctor from military hospital, needs fast delivery'
    },
    {
      id: 'REQ-002',
      date: '2025-07-20',
      customer: {
        name: 'Sarah Mensah',
        email: 'sarah.mensah@gmail.com',
        phone: '+233 244 987 654',
        address: 'Kumasi, Ashanti',
        preferredContact: 'email'
      },
      vehicle: {
        id: 'CAR-002',
        year: 2024,
        make: 'Tesla',
        model: 'Model Y',
        price: 67500,
        color: 'black',
        vin: 'TES2024MDY002'
      },
      preferences: {
        exteriorColor: 'black',
        interiorColor: 'white-leather',
        features: ['autopilot', 'premium-audio', 'glass-roof']
      },
      financing: {
        needed: false
      },
      amount: 67500,
      status: 'Bank Details Sent',
      transactionCode: null,
      bankReference: 'VEH-002-1721481600',
      notes: 'Cash purchase, no financing needed'
    },
    {
      id: 'REQ-003',
      date: '2025-07-20',
      customer: {
        name: 'Major James Osei',
        email: 'james.osei@military.gov.gh',
        phone: '+233 244 555 123',
        address: '37 Military Hospital, Accra',
        preferredContact: 'both'
      },
      vehicle: {
        id: 'CAR-003',
        year: 2024,
        make: 'BYD',
        model: 'Seal',
        price: 52000,
        color: 'gray',
        vin: 'BYD2024SEL003'
      },
      preferences: {
        exteriorColor: 'gray',
        interiorColor: 'black-leather',
        features: ['navigation', 'backup-camera', 'keyless-entry']
      },
      financing: {
        needed: true,
        downPayment: '30',
        loanTerm: '36'
      },
      amount: 52000,
      status: 'Completed',
      transactionCode: 'TXN456789',
      bankReference: 'VEH-003-1721481600',
      notes: 'Military personnel, verified payment completed'
    },
    {
      id: 'REQ-004',
      date: '2025-07-19',
      customer: {
        name: 'Dr. Akosua Frimpong',
        email: 'akosua.frimpong@hospital.com',
        phone: '+233 244 777 888',
        address: 'Korle-Bu, Accra',
        preferredContact: 'email'
      },
      vehicle: {
        id: 'CAR-004',
        year: 2024,
        make: 'BYD',
        model: 'Tang',
        price: 58000,
        color: 'blue',
        vin: 'BYD2024TNG004'
      },
      preferences: {
        exteriorColor: 'blue',
        interiorColor: 'beige-leather',
        features: ['panoramic-roof', 'premium-audio', 'wireless-charging']
      },
      financing: {
        needed: true,
        downPayment: '25',
        loanTerm: '60'
      },
      amount: 58000,
      status: 'Processing Request',
      transactionCode: null,
      bankReference: 'VEH-004-1721395200',
      notes: 'Doctor needs 7-seater for family use'
    }
  ];

  useEffect(() => {
    // Simulate loading
    setTimeout(() => {
      setRequests(mockRequests);
      setLoading(false);
    }, 1000);
  }, []);

  const handleStatusUpdate = (requestId, newStatus) => {
    setRequests(requests.map(req => 
      req.id === requestId ? { ...req, status: newStatus } : req
    ));
  };

  const handleViewDetails = (request) => {
    setSelectedRequest(request);
    setShowModal(true);
  };

  const filteredRequests = requests.filter(request => {
    const matchesSearch = 
      request.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      request.customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      request.customer.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      `${request.vehicle.year} ${request.vehicle.make} ${request.vehicle.model}`.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || request.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const statusColors = {
    'Processing Request': 'bg-gray-700 text-gray-300',
    'Bank Details Sent': 'bg-blue-900 text-blue-300',
    'Payment Verification': 'bg-yellow-900 text-yellow-300',
    'Completed': 'bg-green-900 text-green-300',
    'Cancelled': 'bg-red-900 text-red-300'
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex justify-center items-center">
        <div className="w-12 h-12 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-2xl font-bold text-white">Purchase Requests Management</h1>
            <p className="text-gray-300 mt-1">Verify payments and manage vehicle purchases</p>
          </div>
          <div className="flex space-x-2">
            <button className="inline-flex items-center px-3 py-2 border-2 border-gray-600 rounded-md text-white hover:bg-white hover:text-black transition-all">
              <RefreshCw className="h-4 w-4 mr-1" />
              Refresh
            </button>
            <button className="inline-flex items-center px-3 py-2 border-2 border-gray-600 rounded-md text-white hover:bg-white hover:text-black transition-all">
              <Download className="h-4 w-4 mr-1" />
              Export
            </button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-gray-900 border border-gray-700 p-4 rounded-lg">
            <div className="flex items-center">
              <Clock className="h-8 w-8 text-yellow-400 mr-3" />
              <div>
                <p className="text-gray-300 text-sm">Pending Verification</p>
                <p className="text-xl font-bold text-white">
                  {requests.filter(r => r.status === 'Payment Verification').length}
                </p>
              </div>
            </div>
          </div>
          
          <div className="bg-gray-900 border border-gray-700 p-4 rounded-lg">
            <div className="flex items-center">
              <CheckCircle className="h-8 w-8 text-green-400 mr-3" />
              <div>
                <p className="text-gray-300 text-sm">Completed</p>
                <p className="text-xl font-bold text-white">
                  {requests.filter(r => r.status === 'Completed').length}
                </p>
              </div>
            </div>
          </div>
          
          <div className="bg-gray-900 border border-gray-700 p-4 rounded-lg">
            <div className="flex items-center">
              <Car className="h-8 w-8 text-blue-400 mr-3" />
              <div>
                <p className="text-gray-300 text-sm">Total Requests</p>
                <p className="text-xl font-bold text-white">{requests.length}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-gray-900 border border-gray-700 p-4 rounded-lg">
            <div className="flex items-center">
              <div className="text-green-400 text-2xl font-bold mr-3">$</div>
              <div>
                <p className="text-gray-300 text-sm">Total Value</p>
                <p className="text-xl font-bold text-white">
                  ${requests.reduce((sum, r) => sum + r.amount, 0).toLocaleString()}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-gray-900 border border-gray-700 rounded-lg p-4 mb-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
            <div className="relative w-full md:w-96">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search by ID, customer, email, or vehicle..."
                className="pl-10 pr-3 py-2 border border-gray-600 rounded-md w-full bg-black text-white focus:outline-none focus:ring-2 focus:ring-white focus:border-white"
              />
            </div>
            
            <div className="flex items-center space-x-4">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-3 py-2 border border-gray-600 rounded-md bg-black text-white focus:outline-none focus:ring-2 focus:ring-white focus:border-white"
              >
                <option value="all">All Status</option>
                <option value="Processing Request">Processing Request</option>
                <option value="Bank Details Sent">Bank Details Sent</option>
                <option value="Payment Verification">Payment Verification</option>
                <option value="Completed">Completed</option>
                <option value="Cancelled">Cancelled</option>
              </select>
              
              <span className="text-gray-300 text-sm">
                {filteredRequests.length} of {requests.length} requests
              </span>
            </div>
          </div>
        </div>

        {/* Requests Table */}
        <div className="bg-gray-900 border border-gray-700 rounded-lg shadow-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-700">
              <thead className="bg-black">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                    Request Info
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                    Customer
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                    Vehicle
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                    Amount
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                    Payment
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-300 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-gray-900 divide-y divide-gray-700">
                {filteredRequests.map((request) => (
                  <tr key={request.id} className="hover:bg-gray-800">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div>
                        <div className="text-sm font-medium text-white">{request.id}</div>
                        <div className="text-sm text-gray-400">
                          <Calendar className="h-3 w-3 inline mr-1" />
                          {new Date(request.date).toLocaleDateString()}
                        </div>
                        <div className="text-xs text-gray-500">{request.bankReference}</div>
                      </div>
                    </td>
                    
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div>
                        <div className="text-sm font-medium text-white">{request.customer.name}</div>
                        <div className="text-sm text-gray-400">{request.customer.email}</div>
                        <div className="text-xs text-gray-500">{request.customer.phone}</div>
                      </div>
                    </td>
                    
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div>
                        <div className="text-sm font-medium text-white">
                          {request.vehicle.year} {request.vehicle.make} {request.vehicle.model}
                        </div>
                        <div className="text-sm text-gray-400">
                          {request.preferences.exteriorColor} • {request.preferences.interiorColor}
                        </div>
                        <div className="text-xs text-gray-500">VIN: {request.vehicle.vin}</div>
                      </div>
                    </td>
                    
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-lg font-bold text-white">
                        ${request.amount.toLocaleString()}
                      </div>
                      {request.financing.needed && (
                        <div className="text-xs text-blue-300">
                          {request.financing.downPayment}% down, {request.financing.loanTerm}mo
                        </div>
                      )}
                    </td>
                    
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${statusColors[request.status]}`}>
                        {request.status}
                      </span>
                    </td>
                    
                    <td className="px-6 py-4 whitespace-nowrap">
                      {request.transactionCode ? (
                        <div>
                          <div className="text-sm font-mono text-green-300">{request.transactionCode}</div>
                          <div className="text-xs text-gray-400">Transaction Code</div>
                        </div>
                      ) : (
                        <div className="text-sm text-gray-500">Awaiting Payment</div>
                      )}
                    </td>
                    
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <div className="flex justify-end space-x-2">
                        <button
                          onClick={() => handleViewDetails(request)}
                          className="text-blue-400 hover:text-blue-300"
                          title="View Details"
                        >
                          <Eye className="h-5 w-5" />
                        </button>
                        
                        {request.status === 'Payment Verification' && (
                          <>
                            <button
                              onClick={() => handleStatusUpdate(request.id, 'Completed')}
                              className="text-green-400 hover:text-green-300"
                              title="Approve Payment"
                            >
                              <CheckCircle className="h-5 w-5" />
                            </button>
                            <button
                              onClick={() => handleStatusUpdate(request.id, 'Cancelled')}
                              className="text-red-400 hover:text-red-300"
                              title="Reject Payment"
                            >
                              <XCircle className="h-5 w-5" />
                            </button>
                          </>
                        )}
                        
                        {request.status === 'Processing Request' && (
                          <button
                            onClick={() => handleStatusUpdate(request.id, 'Bank Details Sent')}
                            className="text-yellow-400 hover:text-yellow-300"
                            title="Send Bank Details"
                          >
                            <CheckCircle className="h-5 w-5" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          {filteredRequests.length === 0 && (
            <div className="py-6 text-center text-gray-400">
              <Car className="h-12 w-12 text-gray-600 mx-auto mb-2" />
              No purchase requests found matching your criteria.
            </div>
          )}
        </div>

        {/* Request Details Modal */}
        {showModal && selectedRequest && (
          <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center p-4 z-50">
            <div className="bg-gray-900 border border-gray-700 rounded-lg max-w-4xl w-full max-h-screen overflow-y-auto">
              <div className="p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-bold text-white">Purchase Request Details</h2>
                  <button
                    onClick={() => setShowModal(false)}
                    className="text-gray-400 hover:text-white"
                  >
                    <XCircle className="h-6 w-6" />
                  </button>
                </div>
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Customer Information */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-white border-b border-gray-700 pb-2">Customer Information</h3>
                    <div className="space-y-2">
                      <div>
                        <span className="text-gray-400">Name: </span>
                        <span className="text-white">{selectedRequest.customer.name}</span>
                      </div>
                      <div>
                        <span className="text-gray-400">Email: </span>
                        <span className="text-white">{selectedRequest.customer.email}</span>
                      </div>
                      <div>
                        <span className="text-gray-400">Phone: </span>
                        <span className="text-white">{selectedRequest.customer.phone}</span>
                      </div>
                      <div>
                        <span className="text-gray-400">Address: </span>
                        <span className="text-white">{selectedRequest.customer.address}</span>
                      </div>
                      <div>
                        <span className="text-gray-400">Preferred Contact: </span>
                        <span className="text-white capitalize">{selectedRequest.customer.preferredContact}</span>
                      </div>
                    </div>
                  </div>

                  {/* Vehicle Information */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-white border-b border-gray-700 pb-2">Vehicle Information</h3>
                    <div className="space-y-2">
                      <div>
                        <span className="text-gray-400">Vehicle: </span>
                        <span className="text-white">
                          {selectedRequest.vehicle.year} {selectedRequest.vehicle.make} {selectedRequest.vehicle.model}
                        </span>
                      </div>
                      <div>
                        <span className="text-gray-400">Price: </span>
                        <span className="text-white font-bold">${selectedRequest.vehicle.price.toLocaleString()}</span>
                      </div>
                      <div>
                        <span className="text-gray-400">VIN: </span>
                        <span className="text-white font-mono">{selectedRequest.vehicle.vin}</span>
                      </div>
                      <div>
                        <span className="text-gray-400">Exterior Color: </span>
                        <span className="text-white capitalize">{selectedRequest.preferences.exteriorColor}</span>
                      </div>
                      <div>
                        <span className="text-gray-400">Interior: </span>
                        <span className="text-white capitalize">{selectedRequest.preferences.interiorColor.replace('-', ' ')}</span>
                      </div>
                    </div>
                  </div>

                  {/* Financing Information */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-white border-b border-gray-700 pb-2">Financing</h3>
                    <div className="space-y-2">
                      <div>
                        <span className="text-gray-400">Financing Needed: </span>
                        <span className="text-white">{selectedRequest.financing.needed ? 'Yes' : 'No'}</span>
                      </div>
                      {selectedRequest.financing.needed && (
                        <>
                          <div>
                            <span className="text-gray-400">Down Payment: </span>
                            <span className="text-white">{selectedRequest.financing.downPayment}%</span>
                          </div>
                          <div>
                            <span className="text-gray-400">Loan Term: </span>
                            <span className="text-white">{selectedRequest.financing.loanTerm} months</span>
                          </div>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Payment Information */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-white border-b border-gray-700 pb-2">Payment Information</h3>
                    <div className="space-y-2">
                      <div>
                        <span className="text-gray-400">Status: </span>
                        <span className={`px-2 py-1 rounded text-xs font-medium ${statusColors[selectedRequest.status]}`}>
                          {selectedRequest.status}
                        </span>
                      </div>
                      <div>
                        <span className="text-gray-400">Bank Reference: </span>
                        <span className="text-white font-mono">{selectedRequest.bankReference}</span>
                      </div>
                      {selectedRequest.transactionCode && (
                        <div>
                          <span className="text-gray-400">Transaction Code: </span>
                          <span className="text-green-300 font-mono">{selectedRequest.transactionCode}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Features */}
                {selectedRequest.preferences.features.length > 0 && (
                  <div className="mt-6">
                    <h3 className="text-lg font-semibold text-white border-b border-gray-700 pb-2 mb-4">Requested Features</h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedRequest.preferences.features.map((feature, index) => (
                        <span key={index} className="px-3 py-1 bg-blue-900 text-blue-300 rounded-full text-sm">
                          {feature.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Notes */}
                {selectedRequest.notes && (
                  <div className="mt-6">
                    <h3 className="text-lg font-semibold text-white border-b border-gray-700 pb-2 mb-4">Notes</h3>
                    <p className="text-gray-300 bg-gray-800 p-3 rounded">{selectedRequest.notes}</p>
                  </div>
                )}

                {/* Action Buttons */}
                <div className="mt-8 flex justify-end space-x-3">
                  <button
                    onClick={() => setShowModal(false)}
                    className="px-4 py-2 border-2 border-gray-600 rounded-md text-white hover:bg-white hover:text-black transition-all"
                  >
                    Close
                  </button>
                  
                  <a
                    href={`tel:${selectedRequest.customer.phone}`}
                    className="inline-flex items-center px-4 py-2 border-2 border-blue-600 rounded-md text-blue-400 hover:bg-blue-600 hover:text-white transition-all"
                  >
                    <Phone className="h-4 w-4 mr-2" />
                    Call Customer
                  </a>
                  
                  <a
                    href={`mailto:${selectedRequest.customer.email}`}
                    className="inline-flex items-center px-4 py-2 border-2 border-green-600 rounded-md text-green-400 hover:bg-green-600 hover:text-white transition-all"
                  >
                    <Mail className="h-4 w-4 mr-2" />
                    Email Customer
                  </a>
                  
                  {selectedRequest.status === 'Payment Verification' && (
                    <button
                      onClick={() => {
                        handleStatusUpdate(selectedRequest.id, 'Completed');
                        setShowModal(false);
                      }}
                      className="inline-flex items-center px-4 py-2 border-2 border-white rounded-md text-black bg-white hover:bg-black hover:text-white transition-all"
                    >
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Approve Payment
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PurchaseRequestsAdmin;