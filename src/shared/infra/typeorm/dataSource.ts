import 'reflect-metadata';
import { DataSource } from 'typeorm';

import options from './options';

export default new DataSource(options('default'));
