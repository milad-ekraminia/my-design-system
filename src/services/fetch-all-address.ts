import { getData } from "@/lib/api-method/api-method-functions";

export async function fetchAllAddress() {
  return await getData({
    endPoint: `get-all-address`,
    type: "get",
  });
}
