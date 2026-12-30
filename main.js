
import { events } from "./events.js";

import {
    getEventTitles,
    getAvailableEvents,
    findEventById,
    getTotalSeats,
    sortEventsByDate
} from "./eventFunctions.js";

console.log("===== EVENT TITLES =====");
console.log(getEventTitles(events));

console.log("===== AVAILABLE EVENTS =====");
console.log(getAvailableEvents(events));

console.log("===== FIND EVENT BY ID =====");
console.log(findEventById(events, 3));

console.log("===== TOTAL SEATS =====");
console.log(getTotalSeats(events));

console.log("===== SORT EVENTS BY DATE =====");
console.log(sortEventsByDate(events));
