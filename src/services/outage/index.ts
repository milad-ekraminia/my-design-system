// api/outage.ts
import axios from "axios";

export interface OutageParams {
  status?: string;
  dateRange?: { from: string; to: string };
  search?: string;
}

export interface OutagePayload {
  id?: number;
  title: string;
  status: string;
  description?: string;
  // ...other fields
}
export const fetchOutages = async (params: OutageParams) => {
  const response = await axios.get("/api/outages", {
    params: {
      status: params.status,
      from: params.dateRange?.from,
      to: params.dateRange?.to,
      search: params.search,
    },
  });

  return response.data;
};

export const createOutage = async (data: OutagePayload) => {
  const response = await axios.post("/api/outages", data);
  return response.data;
};

export const updateOutage = async (data: OutagePayload) => {
  const response = await axios.put(`/api/outages/${data.id}`, data);
  return response.data;
};

export const deleteOutage = async (id: number) => {
  const response = await axios.delete(`/api/outages/${id}`);
  return response.data;
};
