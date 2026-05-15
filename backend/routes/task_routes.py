from flask import Blueprint, request, jsonify
from models.task_model import create_task, get_tasks_by_user, update_task_status
from models.user_model import get_user_by_email, get_users_by_manager, get_users_by_team_lead
from datetime import datetime
from bson import ObjectId

task_bp = Blueprint("task", __name__)

# 🔐 Assign Task with role checks
@task_bp.route("/assign", methods=["POST"])
def assign_task():
    data = request.json

    assigned_to = data.get("assigned_to")
    assigned_by = data.get("assigned_by")
    description = data.get("description")

    if not assigned_to or not assigned_by or not description:
        return jsonify({"error": "Missing required fields"}), 400

    assigner = get_user_by_email(assigned_by)
    if not assigner:
        return jsonify({"error": "Invalid assigner"}), 400

    role = assigner["role"]

    # ❌ Employee cannot assign
    if role == "employee":
        return jsonify({"error": "Employees cannot assign tasks"}), 403

    # ✅ Team Lead → only their team
    if role == "team_lead":
        team = get_users_by_team_lead(assigner["email"])
        allowed = [u["email"] for u in team]

        if assigned_to not in allowed:
            return jsonify({"error": "Not your team member"}), 403

    # ✅ Manager → employees + leads under them
    if role == "manager":
        team = get_users_by_manager(assigner["email"])
        allowed = [u["email"] for u in team]

        if assigned_to not in allowed:
            return jsonify({"error": "Not under your management"}), 403

    task = {
        "assigned_to": assigned_to,
        "assigned_by": assigned_by,
        "description": description,
        "status": "pending",
        "created_at": datetime.now()
    }

    create_task(task)

    return jsonify({"message": "Task assigned successfully"})


# 📋 Get tasks (ROLE BASED)
@task_bp.route("/list/<user_id>", methods=["GET"])
def get_tasks(user_id):
    user = get_user_by_email(user_id)

    if not user:
        return jsonify({"error": "User not found"}), 404

    role = user["role"]

    if role == "employee":
        tasks = get_tasks_by_user(user_id)

    elif role == "team_lead":
        team = get_users_by_team_lead(user_id)
        emails = [u["email"] for u in team]
        tasks = []
        for e in emails:
            tasks.extend(get_tasks_by_user(e))

    elif role == "manager":
        team = get_users_by_manager(user_id)
        emails = [u["email"] for u in team]
        tasks = []
        for e in emails:
            tasks.extend(get_tasks_by_user(e))

    else:
        tasks = []

    for t in tasks:
        t["_id"] = str(t["_id"])

    return jsonify(tasks)


# 🔥 UPDATE TASK STATUS (FIXED + VALIDATED)
@task_bp.route("/update-status", methods=["POST"])
def update_status():
    data = request.json

    task_id = data.get("task_id")
    status = data.get("status")

    valid_status = ["pending", "in-progress", "completed"]

    if not task_id or not status:
        return jsonify({"error": "Missing fields"}), 400

    if status not in valid_status:
        return jsonify({"error": "Invalid status"}), 400

    success = update_task_status(task_id, status)

    if not success:
        return jsonify({"error": "Task update failed"}), 500

    return jsonify({"message": "Task updated successfully"})