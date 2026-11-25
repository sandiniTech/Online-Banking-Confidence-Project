# Data Dictionary
## Online Banking Confidence Project

This document describes the structure, data types, constraints, and purpose of the tables used in the Online Banking Confidence Project database.

---

## 1. Participants Table

**Table name:** `participants`

The `participants` table stores the identifying information of participants who take part in the online banking confidence study.

| Column Name | Data Type | Nullable | Default | Description |
|---|---|---|---|---|
| `id` | CHAR(36) | No | — | Unique identifier for each participant |
| `participant_code` | VARCHAR(20) | No | — | Unique code assigned to each participant |
| `created_at` | DATETIME | No | CURRENT_TIMESTAMP | Date and time the participant record was created |

### Constraints

- `id` is the Primary Key.
- `participant_code` must be unique.
- All columns are required (`NOT NULL`).

---

---

## 2. Sessions Table

**Table name:** `sessions`

The `sessions` table stores information about each study session conducted by a participant. It records whether the session is conducted in Training Mode or Prediction Mode and tracks when the session starts and finishes.

| Column Name | Data Type | Nullable | Default | Description |
|---|---|---|---|---|
| `id` | CHAR(36) | No | — | Unique identifier for each session |
| `participant_id` | CHAR(36) | No | — | Identifies the participant who owns the session |
| `mode` | ENUM('training', 'prediction') | No | — | Specifies whether the session is conducted in Training Mode or Prediction Mode |
| `started_at` | DATETIME | No | CURRENT_TIMESTAMP | Date and time when the session starts |
| `completed_at` | DATETIME | Yes | NULL | Date and time when the session is completed |

### Constraints

- `id` is the Primary Key.
- `participant_id` is a Foreign Key referencing `participants(id)`.
- All columns except `completed_at` are required (`NOT NULL`).
- A session must belong to an existing participant.

### Relationships

- One participant can have multiple sessions.
- Each session belongs to one participant.

---

---

## 3. Banking Tasks Table

**Table name:** `banking_tasks`

The `banking_tasks` table stores the predefined banking tasks that participants perform during the study. It contains the task identifiers, task names, descriptions, display order, and activation status.

| Column Name | Data Type | Nullable | Default | Description |
|---|---|---|---|---|
| `id` | CHAR(36) | No | — | Unique identifier for each banking task |
| `task_code` | VARCHAR(30) | No | — | Unique code assigned to each banking task |
| `task_name` | VARCHAR(100) | No | — | Name of the banking task |
| `description` | VARCHAR(255) | Yes | NULL | Description of the banking task |
| `display_order` | INT | No | — | Determines the order in which tasks are displayed |
| `is_active` | TINYINT(1) | No | 1 | Indicates whether the task is active |

### Constraints

- `id` is the Primary Key.
- `task_code` must be unique.
- `display_order` must be unique.
- `description` is optional (`NULL` allowed).
- `is_active` defaults to `1`.

### Purpose in the Project

This table allows the application to manage the six banking tasks centrally. The frontend and backend can retrieve task information from the database rather than hardcoding task details throughout the application.

---

---

## 4. Researchers Table

**Table name:** `researchers`

The `researchers` table stores researcher account information used to authenticate researchers when accessing the Researcher Interface of the Online Banking Confidence Project.

| Column Name | Data Type | Nullable | Default | Description |
|---|---|---|---|---|
| `id` | CHAR(36) | No | — | Unique identifier for each researcher |
| `username` | VARCHAR(50) | No | — | Username used by the researcher to log in |
| `password_hash` | VARCHAR(255) | No | — | Secure hashed password used for authentication |
| `created_at` | DATETIME | No | CURRENT_TIMESTAMP | Date and time the researcher account was created |
| `is_active` | TINYINT(1) | No | 1 | Indicates whether the researcher account is active |

### Constraints

- `id` is the Primary Key.
- `username` must be unique.
- All columns are required (`NOT NULL`).
- `created_at` defaults to the current timestamp.
- `is_active` defaults to `1`.

### Security Consideration

The `password_hash` column is designed to store hashed passwords rather than plain-text passwords. This helps protect researcher credentials if the database is compromised.

---

---

## 5. Task Records Table

**Table name:** `task_records`

The `task_records` table stores the behavioural metrics collected while participants perform individual banking tasks. Each record represents a participant's attempt at a particular banking task within a session. These behavioural features are used to analyse user behaviour and support machine learning-based confidence prediction.

| Column Name | Data Type | Nullable | Description |
|---|---|---|---|
| `id` | CHAR(36) | No | Unique identifier for each task record |
| `session_id` | CHAR(36) | No | Identifies the session in which the task was performed |
| `task_id` | CHAR(36) | No | Identifies the banking task associated with the record |
| `recorded_at` | DATETIME | No | Date and time when the task record was created |
| `task_completion_time_sec` | DOUBLE | No | Time taken to complete the task, measured in seconds |
| `error_count` | INT | No | Number of errors made during the task |
| `hesitation_time_sec` | DOUBLE | No | Total hesitation time during the task, measured in seconds |
| `help_click_count` | INT | No | Number of times the participant clicked for help |
| `misclick_count` | INT | No | Number of unintended or incorrect clicks |
| `form_correction_count` | INT | No | Number of corrections made to form inputs |
| `scroll_count` | INT | No | Number of scrolling actions recorded |
| `mouse_movement_distance` | DOUBLE | No | Total mouse movement distance recorded during the task |
| `mouse_direction_changes` | INT | No | Number of changes in mouse movement direction |
| `mouse_jitter_score` | DOUBLE | No | Score representing irregularity in mouse movement |
| `task_completed` | TINYINT(1) | No | Indicates whether the participant successfully completed the task |
| `confidence_label` | ENUM('low', 'medium', 'high') | Yes | Participant-reported confidence level associated with the task, collected in Training Mode |

### Constraints

- `id` is the Primary Key.
- `session_id` is a Foreign Key referencing `sessions(id)`.
- `task_id` is a Foreign Key referencing `banking_tasks(id)`.
- Behavioural metric values are subject to database validation constraints.
- `mouse_jitter_score` is constrained to a value between `0` and `1`.
- `confidence_label` can contain `low`, `medium`, or `high`.
- `confidence_label` may be `NULL` when a participant confidence rating is not collected.

### Purpose in the Project

This table is the primary source of behavioural data for the Online Banking Confidence Project. The recorded features will be used to:

- Analyse participants' interaction patterns during banking tasks.
- Identify behavioural indicators associated with confidence levels.
- Train machine learning models to predict confidence levels.
- Evaluate the performance of the trained models.

In Training Mode, the participant provides a confidence rating that is stored in `confidence_label` and used as the target label for model training. In Prediction Mode, the system predicts the confidence level from behavioural features without requesting a self-reported confidence rating.

---

## 6. Predictions

The `predictions` table stores the machine learning confidence predictions generated for completed banking task records. It also stores prediction probabilities, class probabilities, explanations, recommendations, and model version information.

| Column | Data Type | Constraints | Description |
|---|---|---|---|
| `id` | CHAR(36) | Primary Key, NOT NULL | Unique identifier for each prediction. |
| `task_record_id` | CHAR(36) | Foreign Key, NOT NULL, UNIQUE | References the associated task record. Each task record can have only one prediction. |
| `predicted_confidence` | ENUM('low', 'medium', 'high') | NOT NULL | Confidence level predicted by the machine learning model. |
| `prediction_probability` | DOUBLE | NOT NULL, CHECK (0–1) | Probability associated with the predicted confidence level. |
| `class_probabilities` | JSON | NOT NULL | Probability values for the Low, Medium, and High confidence classes. |
| `explanation` | TEXT | NULL | Explanation of the factors contributing to the model prediction. |
| `recommendations` | TEXT | NULL | Recommendations generated based on the prediction. |
| `model_version` | VARCHAR(50) | NOT NULL | Identifies the version of the machine learning model used. |
| `created_at` | DATETIME | NOT NULL, DEFAULT CURRENT_TIMESTAMP | Date and time when the prediction was created. |

### Relationships

- Each prediction belongs to one task record.
- A task record can have zero or one prediction.
- Deleting a task record automatically deletes its associated prediction because of the cascading delete constraint.

### Purpose

This table supports storing and analyzing machine learning predictions generated from participants' behavioural data. It allows researchers to examine predicted confidence levels, probability values, explanations, recommendations, and the model version used for each prediction.