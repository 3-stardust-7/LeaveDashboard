import pandas as pd
import json
import numpy as np

excel_file = "LeaveTracking.xlsx"

df = pd.read_excel(excel_file)

# Replace NaN properly
df = df.replace({np.nan: None})

data = df.to_dict(orient="records")

with open("data.json", "w") as f:
    json.dump(data, f, indent=4)

print("✅ Clean JSON generated!")