export const formatDate = (date: Date) => {
  return Intl.DateTimeFormat("pl-PL", {
    hour: "numeric",
    minute: "numeric",
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
};
