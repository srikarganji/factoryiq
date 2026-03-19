import axios from 'axios';
import useAuthStore from '../store/authStore';

// production-ready default to route all Axios hits to the deployed exact URL natively
axios.defaults.baseURL = import.meta.env.VITE_API_URL || '';

const setupAxiosInterceptors = () => {
    axios.interceptors.response.use(
        (response) => response,
        (error) => {
            // If token expires or is invalid (401 Unauthorized)
            if (error.response && error.response.status === 401) {
                useAuthStore.getState().logout();
            }
            return Promise.reject(error);
        }
    );
};

export default setupAxiosInterceptors;
