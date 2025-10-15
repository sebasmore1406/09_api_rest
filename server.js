// Importamos el archivo .env
require('dotenv').config();

// Instanciamos express
const express = require('express');

// Instanciamos cross-over reference system (cors)
const cors = require('cors');

// Instanciamos nuestra conexión a la base de datos
const connectDB = require('./config/db');

// Importamos nuestro router
const studentRoutes = require('./routes/students');

// Nuestro servidor
const app = express();
app.use(cors());
app.use(express.json());

// Implementamos las rutas
app.use('/api/students', studentRoutes);

// Handler para errores 404
app.use((req, res) => res.status(404).json({ message: 'Bad endpoint' })); // Aquí caen todos los next(err)

// Handler para errores 500
app.use((err, req, res, next) => {
    console.error(err);
    const status = err.status || 500;
    res.status(status).json({ message: err.message || 'Server Error' })
});

// Tomamos la configuración del puerto para el servidor desde el archivo .env
const PORT = process.env.PORT || 3000;

// Hacemos la coneción a la base de datos
connectDB()
    .then(() => app.listen(PORT, () => console.log(`:🌐 Server up and running at http://localhost:${PORT}`)))
    .catch(err => {
        console.error(`Server can't start: ${err}`);
        process.exit(1);
    });