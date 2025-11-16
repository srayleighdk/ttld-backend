require('dotenv').config();

export const config = {
  PORT: process.env.PORT || '3003',
  BASE_PATH: process.env.BASE_PATH || '/api',
  SWAGGER_PATH: process.env.SWAGGER_PATH || '/api/swagger',
  API_KEY: process.env.API_KEY || '666FBAE90B7A40428A33B4EF677879BB',
  AUTH: {
    SECRET: process.env.AUTH_SECRET || 'DatViet',
    EXPIRES_IN: process.env.AUTH_EXPIRES_IN || '1d',
    SALT_ROUND: +(process.env.AUTH_SALT_ROUND || '10'),
  },
  SQL: {
    HOST: process.env.SQL_HOST || '124.158.10.3',
    PORT: process.env.SQL_PORT || '1466',
    USERNAME: process.env.SQL_USERNAME || 'lmark_sa',
    PASSWORD: process.env.SQL_PASSWORD || 'lmark@924789',
    DATABASE: process.env.SQL_DATABASE || 'LmarkDb',
    IS_SYNCHORNIZE: process.env.SQL_IS_SYNCHORNIZE || false,
  },
  MAILER: {
    MAIL_SERVER: process.env.MAIL_SERVER || 'support@vietsid.com',
    MAIL_ADDRESS: process.env.MAIL_ADDRESS || 'support@vietsid.com',
    MAIL_HOST: process.env.MAIL_HOST || 'host.emailserver.vn',
    MAIL_PORT: process.env.MAIL_PORT || 587,
    MAIL_PASS: process.env.MAIL_PASS || 'Datviet@924789#',
  },
};
