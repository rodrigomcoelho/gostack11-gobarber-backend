import { readFileSync } from 'fs';
import { DataSourceOptions } from 'typeorm';

export default (name: string): DataSourceOptions => {
  const all = JSON.parse(readFileSync('ormconfig.json', 'utf8'));
  return all.find((options: { name: string }) => options.name === name);
};
