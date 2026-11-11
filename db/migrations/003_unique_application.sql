ALTER TABLE study_members
  ADD CONSTRAINT uq_study_members_pair UNIQUE (study_id, user_id);
