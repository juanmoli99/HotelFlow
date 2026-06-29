import { loadDatabase } from './storage.js';

export function getChartData() {
  const db = loadDatabase();

  const months = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio'];

  const income = [0, 0, 0, 0, 0, 0];

  db.payments.forEach((payment) => {
    const date = new Date(payment.date);

    const month = date.getMonth();

    if (month < 6) {
      income[month] += Number(payment.amount || 0);
    }
  });

  return {
    months,

    income,
  };
}
