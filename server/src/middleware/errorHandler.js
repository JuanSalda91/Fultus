import { env } from '../config/env.js';
import { AppError } from '../utils/appError.js';

// Express identifies error handlers by their 4 parameters
// Keep all four, even if `next` is unused.
// eslint-disable-next-line no-unused-vars

export function errorHandler(err, _req, res, _next) {
    // express.json() throws this when the client sends invalid JSON
    if (err.type === 'entity.parse.failed') {
        err = new AppError('Malformed JSON body', 4045, 'INVALID_JSON');
    }

    const isExpected = err.isOperational === true;
    const statusCode = isExpected ? err.statusCode : 500;

    // Unexpected error are bugs: log the full error server-side
    if (!isExpected) console.error(err);

    // Onse consitent error shape for every endpoint
    res.status(statusCode).json({
        error: {
            code: isExpected ? err.code : 'INTERNAL_ERROR',
            // Never leak internal details to clients for unexpected errors.
            message: isExpected ? err.message : 'Something went wrong',
            ...(isExpected && err.details && { details: err.details }),
            ...(!isExpected && env.nodeEnv !== 'production' && { stack: err.stack }),
        },
    });
}