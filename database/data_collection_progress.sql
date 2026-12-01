USE online_banking_confidence;

SELECT
    (SELECT COUNT(*) FROM participants) AS participant_count,
    (SELECT COUNT(*) FROM sessions) AS session_count,
    (SELECT COUNT(*) FROM task_records) AS task_record_count;