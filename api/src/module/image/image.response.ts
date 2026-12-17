export class ImageResponse {
  readonly key: string
  readonly url: string

  constructor(key: string, url: string) {
    this.key = key
    this.url = url
  }
}
