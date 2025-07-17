

import * as yup from "yup";

export const unplannedOutageSchema = yup.object().shape({
  city: yup.string().optional(),
  district: yup.string().optional(),
  neighborhood: yup.string().optional(),
  // city: yup.string().required("İl zorunludur"),
  // district: yup.string().required("İlçe zorunludur"),
  // neighborhood: yup.string().required("Mahalle zorunludur"),
  stationId: yup.mixed<string | number>().optional(),
  cbsId: yup.string().required("CBS ID zorunludur"),
  complaint: yup.string().required("Şikayet türü zorunludur"),
  importance: yup.string().required("Önem derecesi zorunludur"),
  description: yup.string().required("Açıklama zorunludur"),
});



export const plannedOutageSchema = yup.object().shape({
  city: yup.string().required("İl zorunludur"),
  district: yup.string().required("İlçe zorunludur"),
  neighborhood: yup.string().required("Mahalle zorunludur"),
  stationId: yup.mixed<string | number>().optional(),
  cbsId: yup.string().required("CBS ID zorunludur"),
  reason: yup.string().required("Kesinti nedenini zorunludur"),
  description: yup.string().required("Açıklama zorunludur"),
  startDateTime: yup.string().required("Planlanan Başlangıç Zamanı zorunludur"),
  endDateTime: yup.string().required("Planlanan Bitiş Zamanı zorunludur"),
});
