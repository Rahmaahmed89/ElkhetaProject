export const formatDate = (date) => {
  return date.toLocaleDateString("en-US", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
};

export const getWeekRange = (date) => {
  const currentDate = new Date(date);

  const day = currentDate.getDay();

  // الأسبوع عندنا بيبدأ Saturday
  const daysFromSaturday = (day + 1) % 7;

  const start = new Date(currentDate);
  start.setDate(currentDate.getDate() - daysFromSaturday);

  const end = new Date(start);
  end.setDate(start.getDate() + 6);

  return {
    start,
    end,
  };
};

export const getPreviousWeek = (date) => {
  const previousWeek = new Date(date);
  previousWeek.setDate(previousWeek.getDate() - 7);

  return previousWeek;
};

export const getNextWeek = (date) => {
  const nextWeek = new Date(date);
  nextWeek.setDate(nextWeek.getDate() + 7);

  return nextWeek;
};
export const getPreviousDay = (date) => {
  const previousDay = new Date(date);
  previousDay.setDate(previousDay.getDate() - 1);

  return previousDay;
};

export const getNextDay = (date) => {
  const nextDay = new Date(date);
  nextDay.setDate(nextDay.getDate() + 1);

  return nextDay;
};

export const getPreviousMonth = (date) => {
  const previousMonth = new Date(date);
  previousMonth.setMonth(previousMonth.getMonth() - 1);

  return previousMonth;
};

export const getNextMonth = (date) => {
  const nextMonth = new Date(date);
  nextMonth.setMonth(nextMonth.getMonth() + 1);

  return nextMonth;
};
export const getPreviousDate = (date, view) => {
  const previousDate = new Date(date);

  if (view === "week") {
    previousDate.setDate(previousDate.getDate() - 7);
  }

  if (view === "day") {
    previousDate.setDate(previousDate.getDate() - 1);
  }

  if (view === "month") {
    previousDate.setMonth(previousDate.getMonth() - 1);
  }

  return previousDate;
};

export const getNextDate = (date, view) => {
  const nextDate = new Date(date);

  if (view === "week") {
    nextDate.setDate(nextDate.getDate() + 7);
  }

  if (view === "day") {
    nextDate.setDate(nextDate.getDate() + 1);
  }

  if (view === "month") {
    nextDate.setMonth(nextDate.getMonth() + 1);
  }

  return nextDate;
};