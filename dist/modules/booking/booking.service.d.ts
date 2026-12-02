declare const createBookingIntoDB: (payload: {
    event_id: number;
    tickets_booked: number;
}, userId: number) => Promise<any>;
declare const getBookingsForUserIdFromDB: (userId: string) => Promise<{
    id: any;
    event: {
        id: any;
        title: any;
        date: any;
        location: any;
    };
    tickets_booked: any;
    total_price: any;
    status: any;
    created_at: any;
}[]>;
declare const cancelBookingsFromDB: (bookingId: number, userId: number) => Promise<any>;
export declare const bookingService: {
    createBookingIntoDB: typeof createBookingIntoDB;
    getBookingsForUserIdFromDB: typeof getBookingsForUserIdFromDB;
    cancelBookingsFromDB: typeof cancelBookingsFromDB;
};
export {};
//# sourceMappingURL=booking.service.d.ts.map