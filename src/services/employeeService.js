import { apiClient } from '../utils/apiConfig';

const EMPLOYEE_API = '/api/employees';

const employeeService = {

  getAllEmployees: async () => {
    const response = await apiClient.get(EMPLOYEE_API);
    return response.data;
  },

  createEmployee: async (employee) => {
    const response = await apiClient.post(EMPLOYEE_API, employee);
    return response.data;
  },

  deleteEmployee: async (id) => {
    const response = await apiClient.delete(`${EMPLOYEE_API}/${id}`);
    return response.data;
  },

};

export default employeeService;
