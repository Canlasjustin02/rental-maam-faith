const config = {
    API_BASE_URL: import.meta.env.VITE_APP_API_URL || '/api',
    SOCKET_URL: import.meta.env.VITE_APP_API_HOST || window.location.origin,
    APP_BASE_URL: import.meta.env.VITE_APP_BASE_URL || window.location.origin
};

export default config;