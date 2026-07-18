import api from "./api";
import { DNSRecord, DNSRecordPayload } from "@/types/dnsRecord";

export async function getDNSRecords(zoneId: number, search?: string) {
  const response = await api.get<DNSRecord[]>(`/hosted-zones/${zoneId}/records`, { params: { search } });
  return response.data;
}

export async function createDNSRecord(zoneId: number, record: DNSRecordPayload) {
  const response = await api.post<DNSRecord>(`/hosted-zones/${zoneId}/records`, record);
  return response.data;
}

export async function updateDNSRecord(id: number, record: DNSRecordPayload) {
  const response = await api.put<DNSRecord>(`/records/${id}`, record);
  return response.data;
}

export async function deleteDNSRecord(id: number) {
  await api.delete(`/records/${id}`);
}
