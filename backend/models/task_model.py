from utils.db import tasks_collection
from bson import ObjectId

# 🔥 Create Task
def create_task(task):
    return tasks_collection.insert_one(task)


# 🔥 Get Tasks by User
def get_tasks_by_user(user_id):
    return list(tasks_collection.find({"assigned_to": user_id}))


# 🔥 Update Task Status (SAFE)
def update_task_status(task_id, status):
    try:
        result = tasks_collection.update_one(
            {"_id": ObjectId(task_id)},
            {"$set": {"status": status}}
        )
        return result.modified_count > 0
    except:
        return False