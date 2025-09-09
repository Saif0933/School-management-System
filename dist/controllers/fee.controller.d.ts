import { type Request, type Response } from "express";
export declare const createFee: (req: Request, res: Response) => Promise<void>;
export declare const getAllFees: (req: Request, res: Response) => Promise<void>;
export declare const getFeeById: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
export declare const updateFee: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
export declare const deleteFee: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
//# sourceMappingURL=fee.controller.d.ts.map