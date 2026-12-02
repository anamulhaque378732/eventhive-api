declare const createUserIntoDB: (payload: any) => Promise<any>;
declare const loginUserIntoDB: (payload: {
    email: string;
    password: string;
}) => Promise<{
    token: string;
    user: any;
}>;
export declare const authService: {
    createUserIntoDB: typeof createUserIntoDB;
    loginUserIntoDB: typeof loginUserIntoDB;
};
export {};
//# sourceMappingURL=auth.service.d.ts.map