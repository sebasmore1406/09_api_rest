// Instanciamos el ORM mongoose
const mongoose = require('mongoose');

// Creamos el objeto de conexión a la DB (asíncrono)
const connectDB = async () => {
    try {
        // URI = Uniform Resource Identifier
        await mongoose.connect(process.env.MONGO_URI);
        console.log('✅ MongoDB Connected!');
    } catch (err) {
        console.error(`❌ Error connecting to MongoDB: ${err.message}`);
        throw err;
    }
};

// Exportar la función
module.exports = connectDB;