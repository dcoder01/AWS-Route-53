from pydantic import BaseModel
from typing import Literal


class HostedZoneBase(BaseModel):
    name: str
    description: str | None = None


class HostedZoneCreate(HostedZoneBase):
    pass


class HostedZoneResponse(HostedZoneBase):
    id: int

    class Config:
        from_attributes = True


class DNSRecordBase(BaseModel):
    name: str
    type: Literal[
        "A",
        "AAAA",
        "CNAME",
        "TXT",
        "MX",
        "NS",
        "PTR",
        "SRV",
        "CAA"
    ]
    value: str
    ttl: int = 300


class DNSRecordCreate(DNSRecordBase):
    pass


class DNSRecordResponse(DNSRecordBase):
    id: int
    zone_id: int

    class Config:
        from_attributes = True