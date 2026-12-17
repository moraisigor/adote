import { Injectable, Logger } from '@nestjs/common'

import { DeleteObjectsCommand } from '@aws-sdk/client-s3'
import { isEmpty } from 'lodash-es'

import { ImageStorage } from '../image.storage'

@Injectable()
export class RemoveImageProvider {
  private readonly logger = new Logger(RemoveImageProvider.name)

  constructor(private readonly storage: ImageStorage) {}

  async run(keys: string[]) {
    if (isEmpty(keys)) {
      return
    }

    const { Errors: error = [] } = await this.storage.client.send(
      new DeleteObjectsCommand({
        Bucket: this.storage.name,
        Delete: { Objects: keys.map((key) => ({ Key: key })), Quiet: true }
      })
    )

    if (!isEmpty(error)) {
      const message = error.map((e) => `remove ${e.Key}: ${e.Code}`).join('\n')

      this.logger.error(message)
    }
  }
}
