from flask import Blueprint, jsonify, request

from utils.db import (

    users_collection,
    actions_collection,
    flags_collection,
    tasks_collection

)

from datetime import datetime, timedelta

admin_bp = Blueprint("admin", __name__)


# 🔥 SERIALIZER
def serialize(data):

    data["_id"] = str(data["_id"])

    return data


# 🔥 ALL USERS
@admin_bp.route("/users", methods=["GET"])
def get_all_users():

    users = list(users_collection.find())

    result = []

    for u in users:

        u = serialize(u)

        # 🔥 LIVE THREAT COUNT
        threat_count = actions_collection.count_documents({

            "user_id": u["email"],
            "risk_score": {
                "$gte": 70
            }

        })

        u["threat_count"] = threat_count

        result.append(u)

    return jsonify(result)


# 🔥 ALL THREATS
@admin_bp.route("/threats", methods=["GET"])
def get_all_threats():

    actions = list(

        actions_collection.find()
        .sort("timestamp", -1)
        .limit(500)

    )

    result = []

    for a in actions:

        a = serialize(a)

        if not a.get("role"):

            user = users_collection.find_one({
                "email": a["user_id"]
            })

            a["role"] = (
                user["role"]
                if user else "unknown"
            )

        # 🔥 LIVE SEVERITY
        if a["risk_score"] >= 90:
            a["severity"] = "critical"

        elif a["risk_score"] >= 75:
            a["severity"] = "high"

        elif a["risk_score"] >= 50:
            a["severity"] = "medium"

        else:
            a["severity"] = "low"

        result.append(a)

    return jsonify(result)


# 🔥 HIGH RISK USERS
@admin_bp.route("/high-risk", methods=["GET"])
def get_high_risk_users():

    users = list(users_collection.find())

    risky = []

    for u in users:

        score = u.get("risk_score", 0)

        if score >= 100:

            risky.append({

                "email": u["email"],
                "role": u["role"],
                "risk_score": score

            })

    risky.sort(
        key=lambda x: x["risk_score"],
        reverse=True
    )

    return jsonify(risky)


# 🔥 FLAGS
@admin_bp.route("/flags", methods=["GET"])
def get_flags():

    flags = list(

        flags_collection.find()
        .sort("timestamp", -1)

    )

    result = []

    for f in flags:

        f = serialize(f)

        result.append(f)

    return jsonify(result)


# 🔥 LIVE ALERTS
@admin_bp.route("/alerts", methods=["GET"])
def get_alerts():

    recent = list(

        actions_collection.find({

            "risk_score": {
                "$gte": 85
            },

            "timestamp": {
                "$gte":
                    datetime.now()
                    - timedelta(hours=24)
            }

        })

        .sort("timestamp", -1)

    )

    alerts = []

    for a in recent:

        alerts.append({

            "user_id":
                a["user_id"],

            "action":
                a["action_type"],

            "risk":
                a["risk_score"],

            "role":
                a.get("role", "unknown"),

            "threat":
                a.get(
                    "threat_category",
                    "unknown"
                ),

            "time":
                a["timestamp"]

        })

    return jsonify(alerts)


# 🔥 RISK SCORES
@admin_bp.route("/risk-scores", methods=["GET"])
def get_risk_scores():

    users = list(users_collection.find())

    result = []

    for u in users:

        result.append({

            "email":
                u["email"],

            "role":
                u["role"],

            "risk_score":
                u.get("risk_score", 0)

        })

    result.sort(
        key=lambda x: x["risk_score"],
        reverse=True
    )

    return jsonify(result)


# 🔥 MANAGER + TEAMLEAD HIERARCHY
@admin_bp.route("/team/<manager_id>", methods=["GET"])
def get_manager_team(manager_id):

    manager = users_collection.find_one({
        "email": manager_id
    })

    if not manager:

        return jsonify([])

    role = manager["role"]

    result = []

    # 🔥 MANAGER
    if role == "manager":

        team = list(users_collection.find({

            "$or": [

                {"manager_id": manager_id},
                {"team_lead_id": manager_id}

            ]

        }))

        for u in team:

            result.append(
                serialize(u)
            )

    # 🔥 TEAM LEAD
    elif role == "team_lead":

        team = list(users_collection.find({

            "team_lead_id": manager_id

        }))

        for u in team:

            result.append(
                serialize(u)
            )

    return jsonify(result)


# 🔥 FLAG USER
@admin_bp.route("/flag-user", methods=["POST"])
def flag_user():

    data = request.json

    if (
        not data.get("user_id")
        or not data.get("reason")
    ):

        return jsonify({
            "error": "Missing fields"
        }), 400

    flag = {

        "user_id":
            data["user_id"],

        "reason":
            data["reason"],

        "flagged_by":
            "admin",

        "timestamp":
            datetime.now()

    }

    flags_collection.insert_one(flag)

    return jsonify({

        "message":
            "User flagged successfully"

    })


# 🔥 SOC ANALYTICS
@admin_bp.route("/analytics", methods=["GET"])
def get_analytics():

    total_users =users_collection.count_documents({})

    total_logs =actions_collection.count_documents({})

    critical =actions_collection.count_documents({

            "risk_score": {
                "$gte": 90
            }

        })

    phishing =actions_collection.count_documents({

            "threat_category":
                "phishing"

        })

    data_theft =actions_collection.count_documents({

            "threat_category":
                "data_theft"

        })

    privilege =actions_collection.count_documents({

            "threat_category":
                "privilege_escalation"

        })

    return jsonify({

        "total_users":
            total_users,

        "total_logs":
            total_logs,

        "critical_alerts":
            critical,

        "phishing_attempts":
            phishing,

        "data_theft":
            data_theft,

        "privilege_escalation":
            privilege

    })