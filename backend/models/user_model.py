from utils.db import users_collection

# 🔍 Get user by email
def get_user_by_email(email):
    return users_collection.find_one({"email": email})

# 🔍 Get all users under a manager
def get_users_by_manager(manager_id):
    return list(users_collection.find({"manager_id": manager_id}))

# 🔍 Get all users under a team lead
def get_users_by_team_lead(lead_id):
    return list(users_collection.find({"team_lead_id": lead_id}))