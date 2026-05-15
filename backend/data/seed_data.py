from utils.db import users_collection


def seed_users():

    # 🔥 CLEAR OLD USERS
    users_collection.delete_many({})

    users = [

        # 🔥 ADMIN
        {
            "email": "admin@gmail.com",
            "role": "admin",
            "risk_score": 0
        },

        # 🔥 MANAGERS
        {
            "email": "manager@gmail.com",
            "role": "manager",
            "risk_score": 0
        },

        {
            "email": "manager2@gmail.com",
            "role": "manager",
            "risk_score": 0
        },

        # 🔥 TEAM LEADS
        {
            "email": "lead@gmail.com",
            "role": "team_lead",
            "manager_id": "manager@gmail.com",
            "risk_score": 0
        },

        {
            "email": "teamlead@gmail.com",
            "role": "team_lead",
            "manager_id": "manager@gmail.com",
            "risk_score": 0
        },

        {
            "email": "lead2@gmail.com",
            "role": "team_lead",
            "manager_id": "manager2@gmail.com",
            "risk_score": 0
        },

        # 🔥 EMPLOYEES
        {
            "email": "employee@gmail.com",
            "role": "employee",
            "manager_id": "manager@gmail.com",
            "team_lead_id": "lead@gmail.com",
            "sub_role": "security_engineer",
            "risk_score": 0
        },

        {
            "email": "employee2@gmail.com",
            "role": "employee",
            "manager_id": "manager@gmail.com",
            "team_lead_id": "teamlead@gmail.com",
            "sub_role": "backend_developer",
            "risk_score": 0
        },

        {
            "email": "employee3@gmail.com",
            "role": "employee",
            "manager_id": "manager2@gmail.com",
            "team_lead_id": "lead2@gmail.com",
            "sub_role": "frontend_engineer",
            "risk_score": 0
        },

        # 🔥 EXTRA ENTERPRISE EMPLOYEES
        {
            "email": "developer@gmail.com",
            "role": "employee",
            "manager_id": "manager@gmail.com",
            "team_lead_id": "lead@gmail.com",
            "sub_role": "developer",
            "risk_score": 0
        },

        {
            "email": "tester@gmail.com",
            "role": "employee",
            "manager_id": "manager@gmail.com",
            "team_lead_id": "teamlead@gmail.com",
            "sub_role": "qa_engineer",
            "risk_score": 0
        },

        {
            "email": "analyst@gmail.com",
            "role": "employee",
            "manager_id": "manager2@gmail.com",
            "team_lead_id": "lead2@gmail.com",
            "sub_role": "security_analyst",
            "risk_score": 0
        }

    ]

    users_collection.insert_many(users)

    print("✅ Enterprise users seeded successfully")

if __name__ == "__main__":
    seed_users()