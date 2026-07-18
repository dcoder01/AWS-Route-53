import api from "./api";
import { HostedZone, HostedZonePayload } from "@/types/hostedZone";

export const getHostedZones = async (search?: string) => {
    const response = await api.get<HostedZone[]>("/hosted-zones", {
        params: { search },
    });

    return response.data;
};

export const createHostedZone = async (
    zone: HostedZonePayload
) => {
    const response = await api.post("/hosted-zones", zone);

    return response.data;
};

export const updateHostedZone = async (
    id: number,
    zone: HostedZonePayload
) => {
    const response = await api.put(`/hosted-zones/${id}`, zone);

    return response.data;
};

export const deleteHostedZone = async (id: number) => {
    await api.delete(`/hosted-zones/${id}`);
};
