
import dotenv from 'dotenv';

dotenv.config();

// Cargamos los módulos después de las variables de entorno
const { default: app } = await import('./src/app.js');
const { default: connectDB } = await import('./src/config/database.js');

const PORT = process.env.PORT || 8080;

try {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`EventHub API escuchando en http://localhost:${PORT}`);
  });

} catch (error) {
  console.error('No se pudo iniciar la aplicación:', error.message);
  process.exit(1);
}
