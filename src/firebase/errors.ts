export type SecurityRuleContext = {
    path: string;
    operation: 'get' | 'list' | 'create' | 'update' | 'delete';
    requestResourceData?: any;
};

export class FirestorePermissionError extends Error {
    constructor(public context: SecurityRuleContext) {
        super(`Firestore permission denied for ${context.operation} on ${context.path}`);
        this.name = 'FirestorePermissionError';
    }
}
