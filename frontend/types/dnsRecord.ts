export interface DNSRecord {
    id: number;
    zone_id: number;
    name: string;
    type: string;
    value: string;
    ttl: number;
}

export type DNSRecordPayload = Omit<DNSRecord, "id" | "zone_id">;
