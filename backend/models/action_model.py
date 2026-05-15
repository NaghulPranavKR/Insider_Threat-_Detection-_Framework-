from utils.db import actions_collection

def log_action(action_data):
    return actions_collection.insert_one(action_data)

def get_actions_by_user(user_id):
    return list(actions_collection.find({"user_id": user_id}))

def get_all_actions():
    return list(actions_collection.find())