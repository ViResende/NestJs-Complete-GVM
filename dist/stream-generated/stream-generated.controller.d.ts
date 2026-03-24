export declare class StreamGeneratedController {
    stream(): import("rxjs").Observable<{
        data: {
            sequence: number;
            message: string;
            timestamp: string;
            status: string;
        };
    }>;
}
