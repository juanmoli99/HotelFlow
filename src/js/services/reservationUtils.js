import { getRoomPrice } from './pricesService.js';

export function calculateNights(checkin, checkout) {
  const start = new Date(checkin);

  const end = new Date(checkout);

  const difference = end - start;

  const nights = difference / (1000 * 60 * 60 * 24);

  return nights > 0 ? nights : 0;
}

export function calculateReservationTotal(room, checkin, checkout) {
  const price = getRoomPrice(room);

  const start = new Date(checkin);

  const end = new Date(checkout);

  const sameDay = start.getDate() === end.getDate();

  if (sameDay) {
    const months =
      (end.getFullYear() - start.getFullYear()) * 12 +
      (end.getMonth() - start.getMonth());

    if (months > 0) {
      return price.monthly * months;
    }
  }

  const nights = calculateNights(checkin, checkout);

  return price.daily * nights;
}

export function isDateBetween(date, checkin, checkout) {
  const current = new Date(date);

  const start = new Date(checkin);

  const end = new Date(checkout);

  return current >= start && current < end;
}
