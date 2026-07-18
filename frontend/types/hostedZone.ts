export interface HostedZone {
    id: number;
    name: string;
    description: string;
}

export type HostedZonePayload = Omit<HostedZone, "id">;
