import { EventCreateType } from "./event.interface";
declare const createEventIntoDB: (payload: EventCreateType, organizerId: number) => Promise<any>;
declare const getEventSerach: (search: string) => Promise<any[]>;
declare const getSingleEvent: (id: number) => Promise<any>;
declare const updateEventIntoDB: (eventId: number, userId: number, payload: Partial<EventCreateType>) => Promise<any>;
declare const deleteEventIntoDB: (eventId: number, userId: number) => Promise<null>;
export declare const eventService: {
    createEventIntoDB: typeof createEventIntoDB;
    getEventSerach: typeof getEventSerach;
    getSingleEvent: typeof getSingleEvent;
    updateEventIntoDB: typeof updateEventIntoDB;
    deleteEventIntoDB: typeof deleteEventIntoDB;
};
export {};
//# sourceMappingURL=event.service.d.ts.map