import { Request, Response, RequestHandler, NextFunction } from "express";

const TryCatch = (handler: RequestHandler): RequestHandler => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      await handler(req, res, next);
    } catch (err: any) {
      console.log("SERVER ERROR:");
      console.log(err);

      return res.status(500).json({
        success: false,
        message: err?.message || "Internal Server Error",
      });
    }
  };
};

export default TryCatch;