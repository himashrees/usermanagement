import apiClient from "../utils/apiConfig";

const BASE_URL = "/api/employees";

const employeeService = {

  // Get all employees
  getAllEmployees: async () => {
    const response = await apiClient.get(BASE_URL);
    return response.data;
  },

  // Create employee
  createEmployee: async (employeeData) => {
    const response = await apiClient.post(BASE_URL, employeeData);
    return response.data;
  },

  // Delete employee
  deleteEmployee: async (id) => {
    const response = await apiClient.delete(`${BASE_URL}/${id}`);
    return response.data;
  }
};

export default employeeService;
