# Online Banking Confidence Project — Entity Relationship Diagram (ERD)

## 1. Database Overview

**Database name:** `online_banking_confidence`

The database stores participant information, researcher accounts, research sessions, banking tasks, behavioural task records, and machine learning predictions.

The system supports two modes:

- **Training Mode:** Participants complete banking tasks and provide their confidence rating.
- **Prediction Mode:** Participants complete banking tasks without providing a confidence rating. The machine learning model predicts their confidence based on behavioural data.

## 2. Entity Relationship Diagram

```mermaid
erDiagram
    PARTICIPANTS ||--o{ SESSIONS : starts
    SESSIONS ||--o{ TASK_RECORDS : contains
    BANKING_TASKS ||--o{ TASK_RECORDS : identifies
    TASK_RECORDS ||--o| PREDICTIONS : has

    RESEARCHERS
```

## 3. Table Relationships

### Participants → Sessions
- One participant can have multiple sessions.
- Each session belongs to one participant.
- Relationship: One-to-Many.

### Sessions → Task Records
- One session can contain multiple task records.
- Each task record belongs to one session.
- Relationship: One-to-Many.

### Banking Tasks → Task Records
- One banking task can appear in multiple task records across different sessions.
- Each task record references one banking task.
- Relationship: One-to-Many.

### Task Records → Predictions
- A task record may have one prediction.
- A prediction belongs to exactly one task record.
- The `task_record_id` in the predictions table is unique.
- Relationship: One-to-One (optional prediction).

### Researchers
- Researcher accounts are stored separately.
- Researchers manage the study through the researcher interface.
- Researcher accounts are not directly linked to participant task records in the current database design.

## 4. Banking Tasks

The `banking_tasks` table contains the six predefined banking tasks:

| Display Order | Task Code | Task Name |
|---|---|---|
| 1 | login | Login |
| 2 | balance | Balance Inquiry |
| 3 | beneficiary | Add Beneficiary |
| 4 | transfer | Fund Transfer |
| 5 | otp | OTP Verification |
| 6 | bill_payment | Bill Payment |

## 5. Training and Prediction Data

### Training Mode

- Behavioural metrics are stored in `task_records`.
- The participant's self-reported confidence is stored in `confidence_label`.
- The confidence label is used as the target variable for machine learning training.

### Prediction Mode

- Behavioural metrics are stored in `task_records`.
- `confidence_label` remains NULL.
- The model predicts confidence as Low, Medium, or High.
- The prediction is stored separately in the `predictions` table.
- Prediction probabilities and additional explanation information can also be stored.

## 6. Key Database Constraints

- Every table has a primary key.
- Participant codes are unique.
- Researcher usernames are unique.
- Banking task codes and display orders are unique.
- A session and banking task combination can only have one task record.
- Each task record can have at most one prediction.
- Behavioural count and time measurements must be non-negative.
- Mouse jitter score must be between 0 and 1.
- Prediction probability must be between 0 and 1.
- Foreign keys maintain referential integrity.

---

**Database:** MySQL 8.4  
**Backend:** Python, FastAPI, SQLAlchemy  
**Project:** Online Banking Confidence Project