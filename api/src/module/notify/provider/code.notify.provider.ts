import { Injectable, Logger } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'

import HttpClient, { AxiosResponse as Response, type AxiosInstance as HttpInstance } from 'axios'
import { tr } from 'date-fns/locale'

import { isDevelopment } from '@/helper/env'

@Injectable()
export class CodeNotifyProvider {
  private readonly logger = new Logger(CodeNotifyProvider.name)

  private readonly from: string
  private readonly client: HttpInstance

  constructor(config: ConfigService) {
    this.from = config.getOrThrow('WHATS_APP_FROM')

    this.client = HttpClient.create({
      baseURL: config.getOrThrow('WHATS_APP_URI'),
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${config.getOrThrow('WHATS_APP_KEY')}`
      }
    })
  }

  async run(phone: string, code: string): Promise<boolean> {
    if (isDevelopment) {
      this.logger.log(`${phone} - ${code}`)
    }

    try {
      await this.client.post('/messages', {
        to: phone,
        from: this.from
      })

      return true
    } catch (e) {
      this.logger.error(e)

      return false
    }
  }
}
