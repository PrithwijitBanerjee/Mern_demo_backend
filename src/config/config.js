import dotenv from 'dotenv';
dotenv.config();

const configObj = {
    app: {
        port: process.env.PORT || 5000,
        apiUrl: process.env.API_URL || '/api/v1',
    }, 
    db: {
        url: process.env.DB_URL || 'mongodb://localhost:27017',
        name: process.env.DB_NAME || 'mydatabase',
    }
};

export default configObj;