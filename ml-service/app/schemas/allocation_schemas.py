from __future__ import annotations

from typing import List, Optional
from pydantic import BaseModel, Field


class BuyerOffer(BaseModel):
    buyer_id: int = Field(..., description="Unique buyer identifier")
    offered_price: float = Field(..., description="Price offered per quintal (₹)", gt=0)
    available_quantity: float = Field(..., description="Maximum quantity buyer can purchase (quintals)", gt=0)
    distance_km: float = Field(..., description="Distance from farm to buyer (km)", ge=0)
    quality_preference: Optional[str] = Field(
        default=None, description="Quality grade preference (A/B/C)"
    )


class AllocationRequest(BaseModel):
    total_quantity: float = Field(..., description="Total produce available for sale (quintals)", gt=0)
    quantity_unit: str = Field(default="quintals", description="Unit of quantity")
    buyer_offers: List[BuyerOffer] = Field(..., min_length=1, description="List of buyer offers")

    model_config = {"json_schema_extra": {
        "example": {
            "total_quantity": 100,
            "quantity_unit": "quintals",
            "buyer_offers": [
                {"buyer_id": 1, "offered_price": 2500, "available_quantity": 60, "distance_km": 25},
                {"buyer_id": 2, "offered_price": 2400, "available_quantity": 80, "distance_km": 10},
                {"buyer_id": 3, "offered_price": 2600, "available_quantity": 40, "distance_km": 50},
            ]
        }
    }}


class AllocationItem(BaseModel):
    buyer_id: int
    allocated_quantity: float = Field(..., description="Quintals allocated to this buyer")
    price: float = Field(..., description="Offered price per quintal (₹)")
    expected_revenue: float = Field(..., description="Gross revenue (₹)")
    transport_cost: float = Field(..., description="Estimated transport cost (₹)")
    net_revenue: float = Field(..., description="Net revenue after transport (₹)")


class AllocationResult(BaseModel):
    allocations: List[AllocationItem]
    total_allocated: float
    unallocated: float
    total_net_revenue: float
    optimization_method: str
    solver_status: str
