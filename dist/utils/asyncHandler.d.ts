import { type Request, type Response, type NextFunction, type RequestHandler } from "express";
type AsyncHandler = (req: Request, res: Response, next: NextFunction) => Promise<any>;
declare const asyncHandler: (fn: AsyncHandler) => RequestHandler;
export default asyncHandler;
//# sourceMappingURL=asyncHandler.d.ts.map