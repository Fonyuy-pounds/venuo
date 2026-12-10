-- VENUO Initial PostgreSQL Migration (Version-Controlled)
-- Enforces oversell-prevention CHECK constraints at the database layer.

ALTER TABLE "TicketCategory"
  ADD CONSTRAINT "ticket_category_non_negative_counts"
  CHECK ("capacity" >= 0 AND "sold" >= 0 AND "reserved" >= 0);

ALTER TABLE "TicketCategory"
  ADD CONSTRAINT "ticket_category_no_oversell"
  CHECK ("sold" + "reserved" <= "capacity");

-- Atomic check-in uniqueness is enforced by CheckIn.ticketId UNIQUE index.
