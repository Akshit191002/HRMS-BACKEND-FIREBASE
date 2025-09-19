export class ApiException extends Error {
  public statusCode: number;
  public success: boolean;

  constructor(statusCode: number, message: string) {
    super(message);
    this.statusCode = statusCode;
    this.success = false;

    Object.setPrototypeOf(this, new.target.prototype);
    this.name = this.constructor.name;

    Error.captureStackTrace(this, this.constructor);
  }

  static badRequest(message: string) {
    return new ApiException(400, message);
  }

  static notFound(message: string) {
    return new ApiException(404, message);
  }

  static unauthorized(message: string) {
    return new ApiException(401, message);
  }

  static forbidden(message: string) {
    return new ApiException(403, message);
  }

  static conflict(message: string) {
    return new ApiException(409, message);
  }

  static mismatch(field: string, expected: string, got: string) {
    return new ApiException(422, `${field} mismatch: expected "${expected}", got "${got}"`);
  }
}
