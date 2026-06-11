export class InternalServerError extends Error {
  constructor() {
    super("Failed internal error.");
  }
}
