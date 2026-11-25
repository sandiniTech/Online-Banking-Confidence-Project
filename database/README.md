
# Online Banking Confidence Project - Database Documentation

## 1. Overview

The Online Banking Confidence Project uses a relational database to store participant information, researcher accounts, experiment sessions, banking tasks, behavioural task records, and machine learning predictions.

The database is implemented using MySQL 8.4 and connected to the Python backend through SQLAlchemy ORM.

Database name: `online_banking_confidence`

The database supports two modes:

- Training Mode - stores behavioural metrics and participant self-rated confidence labels.
- Prediction Mode - stores behavioural metrics and machine learning predictions without requiring participant self-ratings.

---

## 2. Database Tables

The database consists of six tables:

| Table | Purpose |
|---|---|
| participants | Stores anonymous participant information |
| researchers | Stores researcher account information |
| sessions | Stores experiment sessions and their modes |
| banking_tasks | Stores the six predefined banking tasks |
| task_records | Stores behavioural metrics collected during task attempts |
| predictions | Stores machine learning prediction results |

---

## 3. Table Descriptions

### 3.1 participants

Stores anonymous participant information.

| Column | Description |
|---|---|
| id | Unique participant identifier (UUID) |
| participant_code | Anonymous participant code |
| created_at | Record creation timestamp |

The participant code is unique and is used to identify participants without storing their real names.

### 3.2 researchers

Stores researcher account information.

| Column | Description |
|---|---|
| id | Unique researcher identifier |
| username | Researcher login username |
| password_hash | Hashed researcher password |
| created_at | Account creation timestamp |
| is_active | Indicates whether the account is active |

Passwords are stored as hashes rather than plaintext passwords.

### 3.3 sessions

Stores information about each participant's experiment session.

| Column | Description |
|---|---|
| id | Unique session identifier |
| participant_id | Participant associated with the session |
| mode | Training or Prediction Mode |
| started_at | Session start timestamp |
| completed_at | Session completion timestamp |

A session belongs to one participant and can contain multiple task records.

### 3.4 banking_tasks

Stores the predefined banking tasks used in the experiment.

| Column | Description |
|---|---|
| id | Unique task identifier |
| task_code | Unique task code |
| task_name | Task display name |
| description | Task description |
| display_order | Order in which tasks are presented |
| is_active | Indicates whether the task is active |

The six predefined banking tasks are:

| Order | Task Code | Task Name |
|---|---|---|
| 1 | login | Login |
| 2 | balance | Balance Inquiry |
| 3 | beneficiary | Add Beneficiary |
| 4 | transfer | Fund Transfer |
| 5 | otp | OTP Verification |
| 6 | bill_payment | Bill Payment |

### 3.5 task_records

Stores behavioural metrics collected during each banking task attempt.

| Column | Description |
|---|---|
| id | Unique task record identifier |
| session_id | Associated session |
| task_id | Associated banking task |
| recorded_at | Record creation timestamp |
| task_completion_time_sec | Time taken to complete the task |
| error_count | Number of errors |
| hesitation_time_sec | Total hesitation time |
| help_click_count | Number of help clicks |
| misclick_count | Number of misclicks |
| form_correction_count | Number of form corrections |
| scroll_count | Number of scrolling actions |
| mouse_movement_distance | Mouse movement distance |
| mouse_direction_changes | Number of mouse direction changes |
| mouse_jitter_score | Mouse movement jitter score |
| task_completed | Indicates whether the task was completed |
| confidence_label | Participant self-rated confidence label |

The confidence label can contain:

- low
- medium
- high

The confidence label is nullable because Prediction Mode does not require a participant self-rating.

Each session can contain only one record for each banking task, enforced through a unique constraint on session_id and task_id.

### 3.6 predictions

Stores machine learning prediction results separately from participant self-ratings.

| Column | Description |
|---|---|
| id | Unique prediction identifier |
| task_record_id | Associated task record |
| predicted_confidence | Predicted confidence level |
| prediction_probability | Probability associated with the predicted class |
| class_probabilities | Probability values for all confidence classes |
| explanation | Explanation of the prediction |
| recommendations | Suggested recommendations |
| model_version | Version of the model used |
| created_at | Prediction creation timestamp |

Predicted confidence levels:

- low
- medium
- high

Each task record can have at most one prediction.

---

## 4. Relationships

The database uses foreign keys to maintain relationships between tables.

- A participant can have multiple sessions.
- A session belongs to one participant.
- A session can contain multiple task records.
- Each task record belongs to one session.
- Each task record references one banking task.
- A banking task can be associated with multiple task records.
- A task record can have one prediction.
- A prediction belongs to one task record.

---

## 5. Training Mode and Prediction Mode

### Training Mode

Training Mode collects behavioural metrics and participant self-rated confidence.

The task record stores the participant's confidence label.

The confidence label is used as the target variable for machine learning model training.

### Prediction Mode

Prediction Mode collects behavioural metrics without requesting a participant self-rating.

The machine learning model predicts the confidence level.

Predicted confidence, probabilities, explanations, and recommendations are stored in the predictions table.

The participant's self-rated confidence label remains NULL in Prediction Mode.

The self-rated confidence label is not used as a prediction input feature.

---

## 6. Constraints and Data Integrity

The database implements integrity rules to prevent invalid records.

### Primary Keys

All tables use unique identifiers as primary keys.

### Foreign Keys

Foreign keys enforce valid relationships between participants, sessions, banking tasks, task records, and predictions.

### Unique Constraints

Unique constraints prevent:

- Duplicate participant codes.
- Duplicate researcher usernames.
- Duplicate banking task codes.
- Duplicate banking task display orders.
- Duplicate task records for the same task within a session.
- More than one prediction for a task record.

### Check Constraints

Check constraints validate behavioural metric values.

Examples:

- Behavioural counts cannot be negative.
- Completion time cannot be negative.
- Hesitation time cannot be negative.
- Mouse movement distance cannot be negative.
- Mouse jitter score must remain between 0 and 1.
- Prediction probability must remain between 0 and 1.

### Nullability

Required fields are defined as NOT NULL.

Optional fields, such as session completion time, prediction explanations, recommendations, model version, and participant confidence labels where applicable, can contain NULL.

---

## 7. Database Technology

| Technology | Purpose |
|---|---|
| MySQL 8.4 | Relational database management system |
| SQLAlchemy ORM | Python object-relational mapping |
| mysql-connector-python | MySQL database driver |
| FastAPI | Backend API framework |
| Pydantic | Data validation |

---

## 8. Database Security

The backend connects to MySQL using a dedicated application database user rather than the root account.

Database credentials and secret keys are stored in the backend environment configuration file.

The `.env` file is excluded from Git version control to prevent credentials from being exposed.

Researcher passwords are stored as password hashes.

Participant identification uses anonymous participant codes.

---

## 9. Database Testing and Verification

The following database tests have been performed:

- Verified MySQL connection through SQLAlchemy.
- Verified all six database tables.
- Verified database tables match ORM models.
- Verified column names match between MySQL and ORM models.
- Verified column nullability matches between MySQL and ORM models.
- Verified ORM data retrieval.
- Tested temporary participant insertion.
- Tested update and delete operations.
- Tested ORM relationships.
- Tested Training Mode task records.
- Tested Prediction Mode records and prediction relationships.
- Verified foreign key enforcement.
- Verified unique constraints.
- Verified check constraints reject invalid values.
- Verified transactions and rollback operations.
- Verified the FastAPI database dependency.
- Completed an end-to-end FastAPI persistence test.

The end-to-end test successfully created, retrieved, and deleted a temporary participant record through a FastAPI HTTP request.

---

## 10. Database Structure Summary

The database contains six tables:

1. participants
2. researchers
3. sessions
4. banking_tasks
5. task_records
6. predictions

The database is designed to support behavioural data collection, confidence label storage, machine learning prediction, and researcher analysis while maintaining data integrity and separating Training Mode data from Prediction Mode results.
