from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from sqlalchemy import or_

from app.database import get_db
from app.models import HostedZone
from app.schemas import (
    HostedZoneCreate,
    HostedZoneResponse,
)

router = APIRouter(
    prefix="/hosted-zones",
    tags=["Hosted Zones"],
)

@router.post(
    "",
    response_model=HostedZoneResponse,
    status_code=201,
)
def create_hosted_zone(
    hosted_zone: HostedZoneCreate,
    db: Session = Depends(get_db),
):
    zone = HostedZone(
        name=hosted_zone.name,
        description=hosted_zone.description,
    )

    db.add(zone)
    db.commit()
    db.refresh(zone)

    return zone



@router.get(
    "",
    response_model=list[HostedZoneResponse],
)
def get_hosted_zones(
    search: str | None = None,
    db: Session = Depends(get_db),
):
    query = db.query(HostedZone)

    if search:
        query = query.filter(
            or_(
                HostedZone.name.contains(search),
                HostedZone.description.contains(search),
            )
        )

    return query.order_by(HostedZone.id.desc()).all()



@router.get(
    "/{zone_id}",
    response_model=HostedZoneResponse,
)
def get_hosted_zone(
    zone_id: int,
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

    return zone


@router.put(
    "/{zone_id}",
    response_model=HostedZoneResponse,
)
def update_hosted_zone(
    zone_id: int,
    hosted_zone: HostedZoneCreate,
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

    zone.name = hosted_zone.name
    zone.description = hosted_zone.description

    db.commit()
    db.refresh(zone)

    return zone





@router.delete("/{zone_id}")
def delete_hosted_zone(
    zone_id: int,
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

    db.delete(zone)
    db.commit()

    return {
        "message": "Hosted Zone deleted successfully"
    }