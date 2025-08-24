// utils/formatDate.ts
export const convertDateToDec25_2035 = (dateInput: string | Date): string => {
  const newDate = new Date(dateInput); // Dec 25, 2035

  const options: Intl.DateTimeFormatOptions = {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  };

  return newDate.toLocaleDateString('en-US', options);
};
