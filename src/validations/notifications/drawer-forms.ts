

import * as yup from "yup";

export const unplannedOutageSchema = yup.object().shape({
  city: yup.string().required("İl zorunludur"),
  district: yup.string().required("İlçe zorunludur"),
  neighborhood: yup.string().required("Mahalle zorunludur"),
  stationId: yup.mixed<string | number>().required("İstasyon zorunludur"),
  cbsId: yup.string().required("CBS ID zorunludur"),
  complaint: yup.string().required("Şikayet türü zorunludur"),
  importance: yup.string().required("Önem derecesi zorunludur"),
  description: yup.string().required("Açıklama zorunludur"),
});
