import pickle
import os

# 🔥 LOAD MODEL
model_path = os.path.join(
    "model",
    "model.pkl"
)

with open(model_path, "rb") as f:

    model, le_action, le_threat, le_role = pickle.load(f)


# 🔥 STATIC FALLBACK RISKS
FALLBACK_RISK = {

    # 🔥 CRITICAL
    "privilege_escalation_attempt": 95,
    "external_mail_share": 90,
    "file_deletion_command": 90,
    "fake_approval": 90,

    # 🔥 HIGH
    "download_file": 75,
    "screen_capture_attempt": 80,
    "visit_suspicious_site": 70,
    "external_network_command": 75,
    "rapid_reassignment": 80,

    # 🔥 MEDIUM
    "share_file": 60,
    "copy_data": 55,
    "view_sensitive_file": 60,
    "employee_overload": 70,
    "window_switch": 40,

    # 🔥 LOW
    "assign_task": 15,
    "task_status_update": 10,
    "code_edit": 5
}


# 🔥 FALLBACK ENGINE
def get_fallback_risk(action_type):

    return FALLBACK_RISK.get(action_type, 50)


# 🔥 MAIN ML ENGINE
def predict_risk(action):

    try:

        action_type =le_action.transform([
                action.get("action_type")
            ])[0]

        threat =le_threat.transform([
                action.get("threat_category", "normal")
            ])[0]

        role =le_role.transform([
                action.get("role", "employee")
            ])[0]

        frequency =action.get("frequency", 1)

        X = [[

            action_type,
            threat,
            role,
            frequency

        ]]

        prediction =model.predict(X)[0]

        prediction =int(prediction)

        # 🔥 SAFETY LIMIT
        prediction =max(5, min(prediction, 100))

        return prediction

    except Exception:

        # 🔥 SMART FALLBACK
        return get_fallback_risk(
            action.get("action_type")
        )