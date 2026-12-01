USE online_banking_confidence;

SELECT
    p.participant_code,
    s.id AS session_id,
    s.mode,
    bt.task_code,
    tr.task_completed,
    tr.task_completion_time_sec,
    tr.error_count,
    tr.hesitation_time_sec,
    tr.help_click_count,
    tr.misclick_count,
    tr.form_correction_count,
    tr.scroll_count,
    tr.mouse_movement_distance,
    tr.mouse_direction_changes,
    tr.mouse_jitter_score,
    tr.confidence_label,
    tr.recorded_at
FROM task_records tr
JOIN sessions s ON tr.session_id = s.id
JOIN participants p ON s.participant_id = p.id
JOIN banking_tasks bt ON tr.task_id = bt.id
ORDER BY tr.recorded_at DESC;