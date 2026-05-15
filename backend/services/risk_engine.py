from datetime import datetime, timedelta
from utils.db import actions_collection

# 🔥 BASE RISK SCORES
BASE_RISK = {

    # 🔥 DATA THEFT
    "copy_data": 45,
    "download_file": 50,
    "external_mail_share": 85,
    "external_email_transfer": 80,
    "external_chat_transfer": 70,
    "share_file": 60,
    "screen_capture_attempt": 75,

    # 🔥 FILE ATTACKS
    "delete_file": 65,
    "file_deletion_command": 85,
    "view_sensitive_file": 55,

    # 🔥 NETWORK
    "external_network_command": 75,
    "visit_suspicious_site": 70,

    # 🔥 TERMINAL
    "privilege_escalation_attempt": 95,
    "system_reconnaissance": 55,

    # 🔥 BEHAVIOR
    "window_switch": 35,
    "outside_working_hours": 60,
    "large_paste_detected": 45,

    # 🔥 MANAGER
    "employee_overload": 75,
    "duplicate_task_assignment": 65,

    # 🔥 TEAM LEAD
    "rapid_reassignment": 80,
    "fake_approval": 90,
    "ignore_alerts": 70,

    # 🔥 NORMAL
    "code_edit": 5,
    "task_status_update": 10,
    "assign_task": 15
}


# 🔥 GET BASE RISK
def get_base_risk(action_type):

    return BASE_RISK.get(action_type, 40)


# 🔥 WORKING HOURS DETECTION
def detect_working_hour_anomaly():

    hour = datetime.now().hour

    if hour < 9 or hour > 17:
        return 25

    return 0


# 🔥 MASS DOWNLOAD DETECTION
def detect_mass_downloads(user_id):

    recent = list(actions_collection.find({
        "user_id": user_id,
        "action_type": "download_file",
        "timestamp": {
            "$gte": datetime.now() - timedelta(minutes=2)
        }
    }))

    if len(recent) >= 5:
        return 40

    return 0


# 🔥 SCREENSHOT SPAM
def detect_screen_capture_spam(user_id):

    recent = list(actions_collection.find({
        "user_id": user_id,
        "action_type": "screen_capture_attempt",
        "timestamp": {
            "$gte": datetime.now() - timedelta(minutes=1)
        }
    }))

    if len(recent) >= 3:
        return 35

    return 0


# 🔥 COMMAND ATTACK CHAIN
def detect_terminal_attack(user_id):

    recent = list(actions_collection.find({
        "user_id": user_id,
        "timestamp": {
            "$gte": datetime.now() - timedelta(minutes=3)
        }
    }))

    actions = [
        r["action_type"]
        for r in recent
    ]

    if (
        "system_reconnaissance" in actions and
        "external_network_command" in actions and
        "privilege_escalation_attempt" in actions
    ):
        return 50

    return 0


# 🔥 PHISHING CHAIN
def detect_phishing_attack(user_id):

    recent = list(actions_collection.find({
        "user_id": user_id,
        "timestamp": {
            "$gte": datetime.now() - timedelta(minutes=5)
        }
    }))

    actions = [
        r["action_type"]
        for r in recent
    ]

    if (
        "visit_suspicious_site" in actions and
        "external_email_transfer" in actions
    ):
        return 45

    return 0


# 🔥 DATA EXFILTRATION
def detect_data_exfiltration(user_id):

    recent = list(actions_collection.find({
        "user_id": user_id,
        "timestamp": {
            "$gte": datetime.now() - timedelta(minutes=5)
        }
    }))

    actions = [
        r["action_type"]
        for r in recent
    ]

    suspicious = [

        "download_file",
        "share_file",
        "external_mail_share",
        "external_chat_transfer",
        "screen_capture_attempt"

    ]

    count = sum(
        1 for a in actions
        if a in suspicious
    )

    if count >= 4:
        return 55

    return 0


# 🔥 REPEATED SUSPICIOUS ACTIVITY
def detect_repeated_behavior(user_id):

    recent = list(actions_collection.find({
        "user_id": user_id,
        "risk_score": {
            "$gte": 60
        },
        "timestamp": {
            "$gte": datetime.now() - timedelta(minutes=10)
        }
    }))

    if len(recent) >= 5:
        return 45

    return 0


# 🔥 INSIDER THREAT SCORE
def calculate_dynamic_risk(user_id, action_type):

    risk = get_base_risk(action_type)

    # 🔥 WORK HOUR BOOST
    risk += detect_working_hour_anomaly()

    # 🔥 MASS DOWNLOAD
    risk += detect_mass_downloads(user_id)

    # 🔥 SCREENSHOT ABUSE
    risk += detect_screen_capture_spam(user_id)

    # 🔥 TERMINAL ATTACK
    risk += detect_terminal_attack(user_id)

    # 🔥 PHISHING
    risk += detect_phishing_attack(user_id)

    # 🔥 DATA EXFILTRATION
    risk += detect_data_exfiltration(user_id)

    # 🔥 REPEATED ACTIVITY
    risk += detect_repeated_behavior(user_id)

    return min(risk, 100)