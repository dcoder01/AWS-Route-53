from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from sqlalchemy import or_

from app.database import get_db
from app.models import HostedZone, DNSRecord
from app.schemas import DNSRecordCreate, DNSRecordResponse

router = APIRouter(tags=["DNS Records"])

@router.post(
    "/hosted-zones/{zone_id}/records",
    response_model=DNSRecordResponse,
    status_code=201,
)
def create_record(
    zone_id: int,
    record: DNSRecordCreate,
    db: Session = Depends(get_db),
):
    zone = (
        db.query(HostedZone)
        .filter(HostedZone.id == zone_id)
        .first()
    )

    if not zone:
        raise HTTPException(
            status_code=404,
            detail="Hosted Zone not found",
        )

    new_record = DNSRecord(
        zone_id=zone_id,
        name=record.name,
        type=record.type,
        value=record.value,
        ttl=record.ttl,
    )

    db.add(new_record)
    db.commit()
    db.refresh(new_record)

    return new_record


@router.get(
    "/hosted-zones/{zone_id}/records",
    response_model=list[DNSRecordResponse],
)
def get_records(
    zone_id: int,
    search: str | None = None,
    db: Session = Depends(get_db),
):
    zone = (
        db.query(HostedZone)
        .filter(HostedZone.id == zone_id)
        .first()
    )

    if not zone:
        raise HTTPException(
            status_code=404,
            detail="Hosted Zone not found",
        )

    query = db.query(DNSRecord).filter(
        DNSRecord.zone_id == zone_id
    )

    if search:
        query = query.filter(
            or_(
                DNSRecord.name.contains(search),
                DNSRecord.type.contains(search),
                DNSRecord.value.contains(search),
            )
        )

    return query.order_by(DNSRecord.id.desc()).all()


@router.get(
    "/records/{record_id}",
    response_model=DNSRecordResponse,
)
def get_record(
    record_id: int,
    db: Session = Depends(get_db),
):
    record = (
        db.query(DNSRecord)
        .filter(DNSRecord.id == record_id)
        .first()
    )

    if not record:
        raise HTTPException(
            status_code=404,
            detail="DNS Record not found",
        )

    return record



@router.put(
    "/records/{record_id}",
    response_model=DNSRecordResponse,
)
def update_record(
    record_id: int,
    updated: DNSRecordCreate,
    db: Session = Depends(get_db),
):
    record = (
        db.query(DNSRecord)
        .filter(DNSRecord.id == record_id)
        .first()
    )

    if not record:
        raise HTTPException(
            status_code=404,
            detail="DNS Record not found",
        )

    record.name = updated.name
    record.type = updated.type
    record.value = updated.value
    record.ttl = updated.ttl

    db.commit()
    db.refresh(record)

    return record


@router.delete("/records/{record_id}")
def delete_record(
    record_id: int,
    db: Session = Depends(get_db),
):
    record = (
        db.query(DNSRecord)
        .filter(DNSRecord.id == record_id)
        .first()
    )

    if not record:
        raise HTTPException(
            status_code=404,
            detail="DNS Record not found",
        )

    db.delete(record)
    db.commit()

    return {
        "message": "DNS Record deleted successfully"
    }