import { format, parseISO, startOfMonth, endOfMonth, eachDayOfInterval, isValid } from 'date-fns';

export const formatDate = (date: string | Date | null | undefined): string => {
  if (!date) return "—"; // show dash if no date

  let parsedDate: Date;

  if (typeof date === "string") {
    parsedDate = parseISO(date);
  } else {
    parsedDate = date;
  }

  if (!isValid(parsedDate)) return "—"; // avoid crash

  return format(parsedDate, "dd/MM/yyyy");
};

export const formatMonth = (date: string | Date | null | undefined): string => {
  if (!date) return "—";

  let parsedDate: Date;

  if (typeof date === "string") {
    parsedDate = parseISO(date);
  } else {
    parsedDate = date;
  }

  if (!isValid(parsedDate)) return "—";

  return format(parsedDate, "MMMM yyyy");
};

export const getCurrentDate = (): string => {
  return format(new Date(), "yyyy-MM-dd");
};

export const getMonthDays = (year: number, month: number): Date[] => {
  const start = startOfMonth(new Date(year, month - 1));
  const end = endOfMonth(new Date(year, month - 1));
  return eachDayOfInterval({ start, end });
};

export const isSameDay = (date1: string | Date, date2: string | Date): boolean => {
  const d1 = typeof date1 === "string" ? parseISO(date1) : date1;
  const d2 = typeof date2 === "string" ? parseISO(date2) : date2;
  if (!isValid(d1) || !isValid(d2)) return false;
  return format(d1, "yyyy-MM-dd") === format(d2, "yyyy-MM-dd");
};
