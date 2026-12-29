import fs from 'fs';
import path from 'path';
import {
  S3Client,
  PutObjectCommand,
  DeleteObjectCommand,
} from '@aws-sdk/client-s3';
import mime from 'mime';

import uploadConfig from '@config/upload';

import IStorageProvider from '../models/IStorageProvider';

class SE3StorageProvider implements IStorageProvider {
  private client: S3Client;

  constructor() {
    this.client = new S3Client({ region: 'us-east-1' });
  }

  public async saveFile(filePath: string): Promise<string> {
    const originalPath = path.resolve(uploadConfig.tempFolder, filePath);

    const fileContent = await fs.promises.readFile(originalPath);

    const ContentType = mime.getType(originalPath);

    if (!ContentType) throw new Error('File not found');

    await this.client.send(
      new PutObjectCommand({
        Bucket: uploadConfig.config.aws.bucket,
        Key: filePath,
        ACL: 'public-read',
        Body: fileContent,
        ContentType,
      }),
    );

    await fs.promises.unlink(originalPath);

    return filePath;
  }

  public async deleteFile(filePath: string): Promise<void> {
    await this.client.send(
      new DeleteObjectCommand({
        Bucket: uploadConfig.config.aws.bucket,
        Key: filePath,
      }),
    );
  }
}

export default SE3StorageProvider;
