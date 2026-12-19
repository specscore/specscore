---
format: https://specscore.org/feature-specification
status: Draft
---

# Feature: Seat Limit

**Status:** Draft
**Source Ideas:** —

## Summary

Decide whether one more seat can be reserved.

## Problem

The last available seat should be bookable without overselling.

## Behavior

#### REQ: admit-with-room

A booking MUST be accepted when the booked count is below capacity.

#### REQ: reject-when-full

A booking MUST be refused when the booked count is at or above capacity.

## Acceptance Criteria

### AC: capacity-boundary
**Requirements:** seat-limit#req:admit-with-room, seat-limit#req:reject-when-full

Bookings succeed while capacity remains and are refused once it is exhausted.

## Open Questions

None at this time.

---
*This document follows the https://specscore.org/feature-specification*
