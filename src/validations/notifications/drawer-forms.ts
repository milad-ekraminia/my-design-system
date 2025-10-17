import * as yup from "yup";

export const createUnplannedOutageSchema = yup.object().shape({
  city: yup.string().required(),
  district: yup.string().required(),
  neighborhood: yup.string().required(),
  stationId: yup.mixed<string | number>().required(),
  cbsId: yup.string().required("CBS ID zorunludur"),
  complaint: yup.string().required("Şikayet türü zorunludur"),
  importance: yup.string().required("Önem derecesi zorunludur"),
  description: yup.string().required("Açıklama zorunludur"),
});

export const plannedOutageSchema = yup.object().shape({
  city: yup.string().optional(),
  district: yup.string().optional(),
  neighborhood: yup.string().optional(),
  stationId: yup.mixed<string | number>().optional(),
  cbsId: yup.string().required("CBS ID zorunludur"),
  reason: yup.string().required("Kesinti nedenini zorunludur"),
  description: yup.string().required("Açıklama zorunludur"),
  startDateTime: yup.string().required("Planlanan Başlangıç Zamanı zorunludur"),
  endDateTime: yup.string().required("Planlanan Bitiş Zamanı zorunludur"),
});

export const stageSchema = yup.object().shape({
  city: yup.string().optional(),
  district: yup.string().optional(),
  neighborhood: yup.string().optional(),
  stationId: yup.mixed<string | number>().optional(),
  cbsId: yup.string().required("CBS ID zorunludur"),
  reason: yup.string().required("Kesinti nedeni zorunludur"),
  description: yup.string().required("Açıklama zorunludur"),
  startDateTime: yup.string().required("Planlanan Başlangıç Zamanı zorunludur"),
  endDateTime: yup.string().required("Planlanan Bitiş Zamanı zorunludur"),
});

export const ompSchema = yup.object({
  cbsId: yup.string().required("CBS ID zorunludur"),
  reason: yup.string().required("Kesinti nedeni zorunludur"),
  description: yup.string().required("Açıklama zorunludur"),
  startDateTime: yup.string().required("Planlanan Başlangıç Zamanı zorunludur"),
  endDateTime: yup.string().required("Planlanan Bitiş Zamanı zorunludur"),
});
export const plannedOutageFormSchema = yup.object({
  stages: yup
    .array()
    .of(stageSchema)
    .min(1, "En az bir aşama eklenmelidir")
    .required("Aşamalar zorunludur"),
  cbsId: yup.string().required("CBS ID zorunludur"),
  reason: yup.string().required("Kesinti nedeni zorunludur"),
  description: yup.string().required("Açıklama zorunludur"),
  startDateTime: yup.string().required("Planlanan Başlangıç Zamanı zorunludur"),
  endDateTime: yup.string().required("Planlanan Bitiş Zamanı zorunludur"),
});
