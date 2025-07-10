export const dateFormater = (date: string) => {
  const currentLanguage = "tr";
  if (!date) return "";

  const parsedDate = new Date(date);
  const year = parsedDate.getFullYear();

  if (year < 2000) return "-";

  return new Intl.DateTimeFormat(currentLanguage === "tr" ? "tr-TR" : "en-US", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  }).format(parsedDate);
};
