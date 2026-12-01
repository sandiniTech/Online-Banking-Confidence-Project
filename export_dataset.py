import mysql.connector
import pandas as pd
from pathlib import Path

# Connect to MySQL
connection = mysql.connector.connect(
    host="localhost",
    user="root",
    password=input("Enter your MySQL root password: "),
    database="online_banking_confidence"
)

query = """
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
    tr.confidence_label
FROM task_records tr
JOIN sessions s ON tr.session_id = s.id
JOIN participants p ON s.participant_id = p.id
JOIN banking_tasks bt ON tr.task_id = bt.id
WHERE s.mode = 'training'
ORDER BY p.participant_code, bt.task_code;
"""

# Read data
df = pd.read_sql(query, connection)

# Export CSV to project root
output_path = Path(__file__).parent / "online_banking_training_dataset.csv"
df.to_csv(output_path, index=False)

connection.close()

print("\nExport successful!")
print(f"Records exported: {len(df)}")
print(f"File saved to: {output_path}")