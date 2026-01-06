import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  // Enable CORS for React frontend (local and production)
  const allowedOrigins = [
    'http://localhost:3000',
    'https://*.netlify.app',
    process.env.FRONTEND_URL,
  ].filter(Boolean);
  
  app.enableCors({
    origin: (origin, callback) => {
      // Allow requests with no origin (like mobile apps or curl requests)
      if (!origin) return callback(null, true);
      
      if (allowedOrigins.some(allowed => {
        if (allowed.includes('*')) {
          return origin.includes(allowed.replace('*', ''));
        }
        return origin === allowed;
      })) {
        callback(null, true);
      } else {
        callback(null, true); // Allow all origins for now, restrict in production if needed
      }
    },
    credentials: true,
  });
  
  const port = process.env.PORT || 3001;
  await app.listen(port);
  console.log(`Currency Converter API is running on port ${port}`);
}
bootstrap();

