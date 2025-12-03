import * as yup from "yup";

export const editDateSchema = yup.object({
  startDateTime: yup.string().required("Başlangıç Zamanı zorunludur"),
  endDateTime: yup.string().required("Bitiş Zamanı zorunludur"),
  description: yup.string().nullable().default(null),
});
