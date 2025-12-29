import * as yup from "yup";

export const editDetailOutageModalSchema = yup.object().shape({
  reason: yup.string().required(),
  cause: yup.string().required(),
  source: yup.string().required(),
});
