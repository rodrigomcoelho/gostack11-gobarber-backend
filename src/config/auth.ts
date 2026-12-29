import { SignOptions } from 'jsonwebtoken';

interface IAuthConfig {
  jwt: {
    secret: string;
    expiresIn: SignOptions['expiresIn'];
  };
}

export default {
  jwt: { secret: process.env.APP_SECRET, expiresIn: '1d' },
} as IAuthConfig;
