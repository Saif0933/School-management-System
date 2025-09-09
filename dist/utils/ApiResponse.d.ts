export declare class ApiResponse<T = any> {
    statusCode: number;
    success: boolean;
    message: string;
    data: T;
    constructor(statusCode: number, data: T, message?: string);
}
//# sourceMappingURL=ApiResponse.d.ts.map