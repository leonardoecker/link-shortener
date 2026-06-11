export class ExistsShortUrl extends Error {
  constructor() {
    super("Short Url exists.");
  }
}
