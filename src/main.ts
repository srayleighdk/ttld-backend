import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { config } from './config';
import { logger } from './logger';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { BadRequestException, Logger, ValidationPipe } from '@nestjs/common';
import { LoggingErrorInterceptor } from './middleware/loggingError.interceptor';
import * as cookieParser from 'cookie-parser';
import * as bodyParser from 'body-parser';
import * as serveStatic from 'serve-static';
import * as path from 'path';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  process.on('uncaughtException', (err) => {
    Logger.error('Uncaught Exception', err.stack);
    process.exit(1);
  });

  process.on('unhandledRejection', (reason, promise) => {
    Logger.warn('Unhandled Rejection', reason);
    // Handle clean up or restart logic here if needed
  });
  app.setGlobalPrefix(config.BASE_PATH);
  app.use(cookieParser());
  // app.useGlobalPipes(
  //   new ValidationPipe({
  //     transform: true,
  //     transformOptions: {
  //       enableImplicitConversion: true, // <- This line here
  //     },
  //   }),
  // );
  app.useGlobalPipes(
    new ValidationPipe({
      transform: true,
      transformOptions: { enableImplicitConversion: true },
      exceptionFactory: (errors) => {
        console.error('Validation Errors:', errors);
        return new BadRequestException(errors);
      },
    }),
  );
  /** Config Swagger */
  const options = new DocumentBuilder()
    .setTitle('Api document')
    .setDescription('The API description')
    .setVersion('1.0')
    .addBearerAuth()
    .build();
  const document = SwaggerModule.createDocument(app, options);
  SwaggerModule.setup(config.SWAGGER_PATH, app, document, {
    explorer: true,
    swaggerOptions: {
      docExpansion: 'none',
      filter: true,
      showRequestDuration: true,
      persistAuthorization: true,
    },
  });

  app.useGlobalInterceptors(new LoggingErrorInterceptor());
  app.useGlobalPipes(new ValidationPipe());
  app.enableCors({
    origin: '*',
    // origin: 'http://localhost:3000', // Frontend URL
    // origin: 'https://ttld.vietsid.com/',
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    exposedHeaders: ['Set-Cookie'],
  });
  app.use(bodyParser.json({ limit: '50mb' }));
  app.use(bodyParser.urlencoded({ limit: '50mb', extended: true }));
  app.use('/public', serveStatic(path.join(__dirname, '..', 'public')));
  const port = config.PORT;
  await app.listen(config.PORT, () => {
    logger.info(`app listen port: ${port}`);
    logger.info(`view swagger http://localhost:${port}${config.SWAGGER_PATH}`);
    console.log(`view swagger http://localhost:${port}${config.SWAGGER_PATH}`);
  });
  // })
}
bootstrap();
