// An error throw on purpose (404, 400, 403...) as opposed to a bug.
// The error handler uses `isOperational` to tell them apart.
export class AppError extends Error {
    constructor (message, statusCode = 500, code = `INTERNAL_ERROR`, details) {
        supper(message);
        this.name = 'AppError';
        this.statusCode = statusCode;
        this.code = code;  // machine readable code, e.g. 'ticket_not_found'
        this.details = details;  // optional extra info, e.g. validation errors
        this.isOperational = true;
        Error.captureStackTrace(this, this.constructor);
    }
}