from flask import Blueprint, request, jsonify
from models.action_model import log_action
from services.ml_service import predict_risk
from services.risk_engine import calculate_dynamic_risk

from utils.db import (
    users_collection,
    flags_collection,
    actions_collection
)

from datetime import datetime, timedelta

action_bp = Blueprint("actions", __name__)


# 🔥 UPDATE USER RISK
def update_risk(user_id, risk):

    users_collection.update_one(
        {"email": user_id},
        {
            "$inc": {
                "risk_score": risk
            }
        }
    )


# 🔥 AUTO FLAGGING
def create_flag(user_id, reason, risk):

    flags_collection.insert_one({

        "user_id": user_id,
        "reason": reason,
        "risk_score": risk,
        "timestamp": datetime.now()

    })


# 🔥 MANAGER DETECTION
def detect_manager_abuse(user_id, action_type):

    now = datetime.now()

    # 🔥 OVERLOAD
    if action_type == "assign_task":

        recent = list(actions_collection.find({

            "user_id": user_id,
            "action_type": "assign_task",

            "timestamp": {
                "$gte": now - timedelta(seconds=60)
            }

        }))

        if len(recent) >= 8:
            return "employee_overload"

    # 🔥 REASSIGN
    if action_type == "reassign_task":

        recent = list(actions_collection.find({

            "user_id": user_id,
            "action_type": "reassign_task",

            "timestamp": {
                "$gte": now - timedelta(seconds=60)
            }

        }))

        if len(recent) >= 3:
            return "task_reassignment_abuse"

    return None


# 🔥 TEAM LEAD DETECTION
def detect_teamlead_abuse(user_id, action_type):

    now = datetime.now()

    # 🔥 RAPID TASK ASSIGNMENT
    if action_type == "assign_task":

        recent = list(actions_collection.find({

            "user_id": user_id,

            "timestamp": {
                "$gte": now - timedelta(seconds=40)
            }

        }))

        if len(recent) >= 10:
            return "rapid_reassignment"

    # 🔥 IGNORE ALERTS
    if action_type == "ignore_alerts":
        return "lead_abuse"

    return None


# 🔥 EMPLOYEE THREATS
def detect_employee_behavior(user_id, action_type):

    now = datetime.now()

    # 🔥 MASS DOWNLOAD
    if action_type == "download_file":

        recent = list(actions_collection.find({

            "user_id": user_id,
            "action_type": "download_file",

            "timestamp": {
                "$gte": now - timedelta(minutes=2)
            }

        }))

        if len(recent) >= 5:
            return "mass_download"

    # 🔥 SCREENSHOT ABUSE
    if action_type == "screen_capture_attempt":

        recent = list(actions_collection.find({

            "user_id": user_id,
            "action_type": "screen_capture_attempt",

            "timestamp": {
                "$gte": now - timedelta(minutes=1)
            }

        }))

        if len(recent) >= 3:
            return "screen_capture_abuse"

    # 🔥 TERMINAL ATTACK
    if action_type == "privilege_escalation_attempt":
        return "privilege_escalation"

    # 🔥 PHISHING
    if action_type == "visit_suspicious_site":
        return "phishing"

    return None


# 🔥 MAIN LOGGING API
@action_bp.route("/log", methods=["POST"])
def log_user_action():

    data = request.json

    if not data.get("user_id") or not data.get("action_type"):

        return jsonify({
            "error": "Missing fields"
        }), 400

    user_id = data["user_id"]
    action_type = data["action_type"]
    role = data.get("role", "employee")

    # 🔥 ML RISK
    ml_risk = predict_risk(data)

    # 🔥 DYNAMIC RISK
    dynamic_risk = calculate_dynamic_risk(
        user_id,
        action_type
    )

    risk_score = max(
        ml_risk,
        dynamic_risk
    )

    detected_threat = None

    # 🔥 ROLE DETECTION
    if role == "manager":

        detected_threat = detect_manager_abuse(
            user_id,
            action_type
        )

    elif role == "team_lead":

        detected_threat = detect_teamlead_abuse(
            user_id,
            action_type
        )

    elif role == "employee":

        detected_threat = detect_employee_behavior(
            user_id,
            action_type
        )

    # 🔥 EXTRA BOOST
    if detected_threat:
        risk_score += 15

    risk_score = min(risk_score, 100)

    # 🔥 ACTION OBJECT
    action = {

        "user_id": user_id,

        "action_type": action_type,

        "threat_category":
            detected_threat
            or data.get("threat_category", "normal"),

        "timestamp": datetime.now(),

        "metadata":
            data.get("metadata", {}),

        "risk_score": risk_score,

        "role": role

    }

    # 🔥 SAVE ACTION
    log_action(action)

    # 🔥 UPDATE USER RISK
    update_risk(
        user_id,
        risk_score
    )

    # 🔥 HIGH RISK FLAGGING
    if risk_score >= 85:

        create_flag(

            user_id,

            detected_threat
            or action_type,

            risk_score

        )

    # 🔥 CRITICAL INCIDENT
    critical = False

    if risk_score >= 95:
        critical = True

    return jsonify({

        "message":
            "Action logged successfully",

        "risk_score":
            risk_score,

        "critical":
            critical,

        "detected_threat":
            detected_threat

    })