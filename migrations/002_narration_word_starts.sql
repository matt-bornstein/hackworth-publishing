-- Flat, clip-relative seconds only. Existing recordings keep their original caption timing.
alter table narration_clips add column word_starts double precision[];
