-- Item-wise discounts (additive only)
ALTER TABLE invoice_items ADD COLUMN discount INTEGER NOT NULL DEFAULT 0;
ALTER TABLE invoice_items ADD COLUMN disc_label TEXT;
