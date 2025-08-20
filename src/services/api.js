// Helper function to handle API responses
const handleResponse = async (response) => {
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Something went wrong');
    }
    return response.json();
  };
  
  // Mock API class with methods similar to axios
  export const api = {
    // GET request
    get: async (url) => {
      // This is a mock implementation
      // In a real app, you would use fetch or axios
      console.log(`GET request to ${url}`);
      return Promise.resolve({ data: {} });
    },
    
    // POST request
    post: async (url, data) => {
      // This is a mock implementation
      console.log(`POST request to ${url}`, data);
      return Promise.resolve({ data: {} });
    },
    
    // PUT request
    put: async (url, data) => {
      // This is a mock implementation
      console.log(`PUT request to ${url}`, data);
      return Promise.resolve({ data: {} });
    },
    
    // PATCH request
    patch: async (url, data) => {
      // This is a mock implementation
      console.log(`PATCH request to ${url}`, data);
      return Promise.resolve({ data: {} });
    },
    
    // DELETE request
    delete: async (url) => {
      // This is a mock implementation
      console.log(`DELETE request to ${url}`);
      return Promise.resolve({ data: {} });
    }
  };
  
  export default api;