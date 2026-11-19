CREATE INDEX idx_studies_category_deadline
  ON studies (category, deadline DESC);

CREATE INDEX idx_study_members_user_status
  ON study_members (user_id, status);
