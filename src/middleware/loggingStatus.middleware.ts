import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
import { logger } from 'src/logger';

@Injectable()
export class LoggingMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    let author = null;
    const method = req.method;
    const url = req.originalUrl;
    if (req.cookies.token) {
      author = JSON.parse(
        Buffer.from(req.cookies.token.split('.')[1], 'base64').toString(),
      );
    }
    if (!author && req.headers.authorization) {
      const token = req.headers.authorization.split(' ')[1];
      if (token) {
        author = JSON.parse(
          Buffer.from(token.split('.')[1], 'base64').toString(),
        );
      }
    }
    if (author) {
      logger.info(
        `User: ${author.name || 'Guest'} | Method: ${method} | URL: ${url}`,
      );
      next();
    } else {
      console.log('No author information available');
      next();
    }
  }
}
