const config = {
    development: {
        API_BASE_URL: '/api',
        SOCKET_URL: window.location.origin,
        APP_BASE_URL: window.location.origin
    },
    production: {
        API_BASE_URL: '/api',  // Proxied through nginx
        SOCKET_URL: window.location.origin,  // Same origin
        APP_BASE_URL: window.location.origin  // Same origin
    }
};

export default config[process.env.NODE_ENV || 'development'];