import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { CheckCircle, Car, Calendar, Phone, Mail, Download, ArrowRight } from 'lucide-react';

const PurchaseSuccess = () => {
  const location = useLocation();
  const { order, car, message } = location.state || {};

  if (!order || !car) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Order not found</h1>
          <Link
            to="/shop"
            className="inline-flex items-center px-6 py-3 border-2 border-white rounded-md text-white hover:bg-white hover:text-black transition-all"
          >
            Back to Shop
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Success Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-white rounded-full mb-4">
            <CheckCircle className="h-10 w-10 text-black" />
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">
            Purchase Request Submitted Successfully!
          </h1>
          <p className="text-gray-300 text-lg">
            {message || 'Your vehicle purchase request has been received and is being processed.'}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Order Details */}
          <div className="bg-gray-900 border border-gray-700 rounded-lg p-6">
            <h2 className="text-xl font-bold text-white mb-4">Order Details</h2>
            
            <div className="space-y-4">
              <div className="flex justify-between">
                <span className="text-gray-300">Order Reference:</span>
                <span className="text-white font-mono">{order.bankReference}</span>
              </div>
              
              <div className="flex justify-between">
                <span className="text-gray-300">Transaction Code:</span>
                <span className="text-white font-mono">{order.transactionCode}</span>
              </div>
              
              <div className="flex justify-between">
                <span className="text-gray-300">Amount:</span>
                <span className="text-white font-bold">${order.amount?.toLocaleString()}</span>
              </div>
              
              <div className="flex justify-between">
                <span className="text-gray-300">Date:</span>
                <span className="text-white">{new Date(order.timestamp).toLocaleDateString()}</span>
              </div>
              
              <div className="border-t border-gray-700 pt-4">
                <h3 className="font-semibold text-white mb-2">Customer Information</h3>
                <div className="space-y-1 text-sm">
                  <p className="text-gray-300">Name: <span className="text-white">{order.customerInfo.fullName}</span></p>
                  <p className="text-gray-300">Email: <span className="text-white">{order.customerInfo.email}</span></p>
                  <p className="text-gray-300">Phone: <span className="text-white">{order.customerInfo.phone}</span></p>
                  {order.customerInfo.address && (
                    <p className="text-gray-300">Address: <span className="text-white">{order.customerInfo.address}</span></p>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Vehicle Details */}
          <div className="bg-gray-900 border border-gray-700 rounded-lg p-6">
            <h2 className="text-xl font-bold text-white mb-4">Vehicle Details</h2>
            
            <div className="mb-4">
              <img
                src={car.imageUrl || "/api/placeholder/300/200"}
                alt={`${car.year} ${car.make} ${car.model}`}
                className="w-full h-40 object-cover rounded-md"
              />
            </div>
            
            <div className="space-y-3">
              <div>
                <h3 className="font-semibold text-white">{car.year} {car.make} {car.model}</h3>
                <p className="text-gray-400">{car.category}</p>
              </div>
              
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="text-gray-300">
                  <span className="block">Year:</span>
                  <span className="text-white font-medium">{car.year}</span>
                </div>
                <div className="text-gray-300">
                  <span className="block">Mileage:</span>
                  <span className="text-white font-medium">{car.mileage?.toLocaleString()} mi</span>
                </div>
                <div className="text-gray-300">
                  <span className="block">Fuel Type:</span>
                  <span className="text-white font-medium">{car.fuelType}</span>
                </div>
                <div className="text-gray-300">
                  <span className="block">Location:</span>
                  <span className="text-white font-medium">{car.location}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Next Steps */}
        <div className="mt-8 bg-gray-900 border border-gray-700 rounded-lg p-6">
          <h2 className="text-xl font-bold text-white mb-4">What Happens Next?</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-white rounded-full mb-3">
                <span className="text-black font-bold">1</span>
              </div>
              <h3 className="font-semibold text-white mb-2">Verification</h3>
              <p className="text-gray-300 text-sm">
                We'll verify your payment and transaction details within 24 hours.
              </p>
            </div>
            
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-white rounded-full mb-3">
                <span className="text-black font-bold">2</span>
              </div>
              <h3 className="font-semibold text-white mb-2">Contact</h3>
              <p className="text-gray-300 text-sm">
                Our sales team will contact you to confirm details and schedule vehicle inspection.
              </p>
            </div>
            
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-white rounded-full mb-3">
                <span className="text-black font-bold">3</span>
              </div>
              <h3 className="font-semibold text-white mb-2">Completion</h3>
              <p className="text-gray-300 text-sm">
                Complete paperwork, final payment if needed, and receive your vehicle keys.
              </p>
            </div>
          </div>
        </div>

        {/* Contact Information */}
        <div className="mt-8 bg-gray-900 border border-gray-700 rounded-lg p-6">
          <h2 className="text-xl font-bold text-white mb-4">Need Assistance?</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex items-start space-x-3">
              <Phone className="h-6 w-6 text-white mt-1" />
              <div>
                <h3 className="font-semibold text-white">Call Us</h3>
                <p className="text-gray-300">+233 123 456 789</p>
                <p className="text-gray-400 text-sm">Mon-Sat: 8:00 AM - 6:00 PM</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-3">
              <Mail className="h-6 w-6 text-white mt-1" />
              <div>
                <h3 className="font-semibold text-white">Email Us</h3>
                <p className="text-gray-300">sales@globalholdings.com</p>
                <p className="text-gray-400 text-sm">We'll respond within 4 hours</p>
              </div>
            </div>
          </div>
        </div>

        {/* Important Notice */}
        <div className="mt-8 bg-yellow-900 border border-yellow-600 rounded-lg p-6">
          <h2 className="text-lg font-bold text-yellow-200 mb-2">Important Notice</h2>
          <ul className="text-yellow-100 text-sm space-y-1">
            <li>• Keep your transaction code and order reference for future communication</li>
            <li>• Ensure your payment was successful and funds were debited from your account</li>
            <li>• Our team will verify payment before proceeding with the sale</li>
            <li>• If payment verification fails, we'll contact you for alternative payment methods</li>
            <li>• All sales are subject to vehicle availability and final inspection</li>
          </ul>
        </div>

        {/* Action Buttons */}
        <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
          <button
            onClick={() => window.print()}
            className="inline-flex items-center px-6 py-3 border-2 border-white rounded-md text-white bg-transparent hover:bg-white hover:text-black transition-all"
          >
            <Download className="mr-2 h-5 w-5" />
            Print Receipt
          </button>
          
          <Link
            to="/shop"
            className="inline-flex items-center px-6 py-3 border-2 border-white rounded-md text-black bg-white hover:bg-black hover:text-white transition-all"
          >
            Browse More Vehicles
            <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
          
          <a
            href="https://heyzine.com/flip-book/1ccf79682d.html"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-6 py-3 border-2 border-gray-400 rounded-md text-gray-300 bg-transparent hover:bg-gray-400 hover:text-black transition-all"
          >
            View Catalog
          </a>
        </div>

        {/* Footer Message */}
        <div className="mt-8 text-center">
          <p className="text-gray-400 text-sm">
            Thank you for choosing Global Holdings. We look forward to serving you!
          </p>
        </div>
      </div>
    </div>
  );
};

export default PurchaseSuccess;