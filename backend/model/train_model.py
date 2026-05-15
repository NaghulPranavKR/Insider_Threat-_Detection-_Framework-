import pandas as pd
from sklearn.preprocessing import LabelEncoder
from sklearn.linear_model import LogisticRegression
import pickle

# Sample dataset (you can expand later)
data = [
    ["download_file", "data_theft", "employee", 1, 85],
    ["delete_file", "sabotage", "employee", 1, 90],
    ["fake_expense", "fraud", "employee", 1, 80],
    ["view_salary", "snooping", "employee", 1, 70],
    ["click_link", "phishing", "employee", 1, 50],
    ["share_credentials", "lateral_movement", "employee", 1, 75],
    ["upload_file", "disruption", "employee", 1, 95],
]

df = pd.DataFrame(data, columns=[
    "action_type", "threat_category", "role", "frequency", "risk"
])

# Encode categorical data
le_action = LabelEncoder()
le_threat = LabelEncoder()
le_role = LabelEncoder()

df["action_type"] = le_action.fit_transform(df["action_type"])
df["threat_category"] = le_threat.fit_transform(df["threat_category"])
df["role"] = le_role.fit_transform(df["role"])

X = df[["action_type", "threat_category", "role", "frequency"]]
y = df["risk"]

# Train model
model = LogisticRegression()
model.fit(X, y)

# Save model + encoders
with open("model/model.pkl", "wb") as f:
    pickle.dump((model, le_action, le_threat, le_role), f)

print("✅ Model trained and saved!")