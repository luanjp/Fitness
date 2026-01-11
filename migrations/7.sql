
CREATE TABLE performance_scores (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL,
  score INTEGER NOT NULL,
  frequency_score INTEGER,
  consistency_score INTEGER,
  goals_score INTEGER,
  recorded_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_performance_scores_user_id ON performance_scores(user_id);
CREATE INDEX idx_performance_scores_recorded_at ON performance_scores(recorded_at);
