import { NextFunction, Request, RequestHandler, Response } from 'express'
import { ZodTypeAny } from 'zod'
import { AppError } from '../utils/AppError'

interface ValidateRequestOptions {
  body?: ZodTypeAny
  params?: ZodTypeAny
  query?: ZodTypeAny
}

export function validateRequest(options: ValidateRequestOptions): RequestHandler {
  return (req: Request, res: Response, next: NextFunction) => {
    try {
      if (options.body) {
        req.body = options.body.parse(req.body)
      }

      if (options.params) {
        req.params = options.params.parse(req.params)
      }

      if (options.query) {
        req.query = options.query.parse(req.query)
      }

      next()
    } catch (error) {
      if (error instanceof Error) {
        next(new AppError(error.message, 400))
        return
      }

      next(new AppError('Invalid request', 400))
    }
  }
}
