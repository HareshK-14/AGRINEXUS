"""
Buyer Allocation Optimizer
Linear Programming using Google OR-Tools with Greedy fallback.
Objective: Maximize total net revenue (Offered price - Transport cost)
Constraints:
- Total allocated <= available harvest quantity
- Allocation to buyer_i <= buyer_i.available_quantity
- Non-negativity
"""
from __future__ import annotations

import logging
from typing import Any, Dict, List

logger = logging.getLogger(__name__)

# Transport cost assumption: ₹12 per km per tonne = ₹1.2 per km per quintal (1 tonne = 10 quintals)
TRANSPORT_COST_PER_KM_PER_QUINTAL = 1.20


def optimize_allocation(total_quantity: float, buyer_offers: List[Dict[str, Any]]) -> Dict[str, Any]:
    """
    Solves buyer allocation problem via LP optimization.
    Falls back to sorted greedy allocation if solver is unavailable.
    """
    if not buyer_offers or total_quantity <= 0:
        return {
            "allocations": [],
            "total_allocated": 0.0,
            "unallocated": total_quantity,
            "total_net_revenue": 0.0,
            "optimization_method": "none",
            "solver_status": "EMPTY_INPUT"
        }

    try:
        from ortools.linear_solver import pywraplp

        solver = pywraplp.Solver.CreateSolver("GLOP")
        if not solver:
            logger.warning("OR-Tools GLOP solver not available. Using greedy fallback.")
            return _greedy_allocation(total_quantity, buyer_offers)

        # Variables: x[i] = quantity allocated to buyer i
        x = {}
        for i, offer in enumerate(buyer_offers):
            max_qty = min(float(offer["available_quantity"]), total_quantity)
            x[i] = solver.NumVar(0.0, max_qty, f"x_{i}")

        # Constraint: sum(x[i]) <= total_quantity
        solver.Add(solver.Sum(x[i] for i in range(len(buyer_offers))) <= total_quantity)

        # Objective: Maximize sum(x[i] * net_price[i])
        objective = solver.Objective()
        for i, offer in enumerate(buyer_offers):
            dist = float(offer.get("distance_km", 0.0))
            t_cost_per_q = dist * TRANSPORT_COST_PER_KM_PER_QUINTAL
            net_price = float(offer["offered_price"]) - t_cost_per_q
            objective.SetCoefficient(x[i], net_price)

        objective.SetMaximization()
        status = solver.Solve()

        if status == pywraplp.Solver.OPTIMAL:
            allocations = []
            total_allocated = 0.0
            total_net_rev = 0.0

            for i, offer in enumerate(buyer_offers):
                qty = round(float(x[i].solution_value()), 2)
                if qty > 0.001:
                    price = float(offer["offered_price"])
                    dist = float(offer.get("distance_km", 0.0))
                    t_cost = round(qty * dist * TRANSPORT_COST_PER_KM_PER_QUINTAL, 2)
                    gross_rev = round(qty * price, 2)
                    net_rev = round(gross_rev - t_cost, 2)

                    allocations.append({
                        "buyer_id": int(offer["buyer_id"]),
                        "allocated_quantity": qty,
                        "price": price,
                        "expected_revenue": gross_rev,
                        "transport_cost": t_cost,
                        "net_revenue": net_rev
                    })
                    total_allocated += qty
                    total_net_rev += net_rev

            return {
                "allocations": allocations,
                "total_allocated": round(total_allocated, 2),
                "unallocated": round(max(0.0, total_quantity - total_allocated), 2),
                "total_net_revenue": round(total_net_rev, 2),
                "optimization_method": "OR-Tools Linear Programming (GLOP)",
                "solver_status": "OPTIMAL"
            }
        else:
            logger.warning(f"OR-Tools solver returned status {status}. Falling back to greedy.")
            return _greedy_allocation(total_quantity, buyer_offers)

    except Exception as e:
        logger.error(f"Optimization error: {e}. Falling back to greedy.")
        return _greedy_allocation(total_quantity, buyer_offers)


def _greedy_allocation(total_quantity: float, buyer_offers: List[Dict[str, Any]]) -> Dict[str, Any]:
    """Greedy allocation: sort by net price descending."""
    scored = []
    for offer in buyer_offers:
        dist = float(offer.get("distance_km", 0.0))
        t_cost = dist * TRANSPORT_COST_PER_KM_PER_QUINTAL
        net_price = float(offer["offered_price"]) - t_cost
        scored.append((net_price, t_cost, offer))

    scored.sort(key=lambda s: s[0], reverse=True)

    remaining = total_quantity
    allocations = []
    total_allocated = 0.0
    total_net_rev = 0.0

    for net_price, t_cost_unit, offer in scored:
        if remaining <= 0:
            break
        alloc_qty = min(remaining, float(offer["available_quantity"]))
        if alloc_qty > 0:
            gross = round(alloc_qty * float(offer["offered_price"]), 2)
            t_cost = round(alloc_qty * t_cost_unit, 2)
            net = round(gross - t_cost, 2)

            allocations.append({
                "buyer_id": int(offer["buyer_id"]),
                "allocated_quantity": round(alloc_qty, 2),
                "price": float(offer["offered_price"]),
                "expected_revenue": gross,
                "transport_cost": t_cost,
                "net_revenue": net
            })
            remaining -= alloc_qty
            total_allocated += alloc_qty
            total_net_rev += net

    return {
        "allocations": allocations,
        "total_allocated": round(total_allocated, 2),
        "unallocated": round(max(0.0, total_quantity - total_allocated), 2),
        "total_net_revenue": round(total_net_rev, 2),
        "optimization_method": "Greedy Net Revenue Ranking (Fallback)",
        "solver_status": "GREEDY_SUCCESS"
    }
