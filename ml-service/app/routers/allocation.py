from fastapi import APIRouter
from app.schemas.allocation_schemas import AllocationRequest, AllocationResult
from app.models.allocation_optimizer import optimize_allocation

router = APIRouter(tags=["Buyer Allocation & Optimization"])


@router.post("/allocation", response_model=AllocationResult)
async def compute_allocation(request: AllocationRequest):
    offers = [offer.model_dump() for offer in request.buyer_offers]
    result = optimize_allocation(
        total_quantity=request.total_quantity,
        buyer_offers=offers
    )
    return AllocationResult(**result)
