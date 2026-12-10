-- Emails already on Naomi's Google Sheet list ("Flodesk Subscribers").
-- A portal sign-in whose email is in neither this table nor roe_subscribers is sent to Zapier,
-- which adds the person to the sheet. The email is then recorded here so it is only added once.
CREATE TABLE IF NOT EXISTS roe_sheet_emails (
  email TEXT PRIMARY KEY,
  added_at TEXT
);
