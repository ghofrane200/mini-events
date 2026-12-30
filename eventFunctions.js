export function displayEvent(event) {
    console.log(`Event: ${event.title}`);
    console.log(`Date: ${event.date}`);
    console.log(`Club: ${event.club}`);
    console.log(`Seats: ${event.seats}`);
}

export function copyEventWithNewSeats(event, newSeats) {
    return {
        ...event,
        seats: newSeats
    };
}
export function getEventTitles(events) {
    return events.map(event => event.title);
}

export function getAvailableEvents(events) {
    return events.filter(event => event.seats >= 20);
}

export function findEventById(events, id) {
    return events.find(event => event.id === id);
}

export function getTotalSeats(events) {
    return events.reduce((total, event) => {
        return total + event.seats;
    }, 0);
}

export function sortEventsByDate(events) {
    return [...events].sort((a, b) => {
        return a.date.localeCompare(b.date);
    });
}
