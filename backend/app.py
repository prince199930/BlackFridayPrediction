import uvicorn
from fastapi import FastAPI
from pydantic import BaseModel
import joblib
import numpy as np
from fastapi.middleware.cors import CORSMiddleware # Import CORSMiddleware

# Load model + tokenizer
model = joblib.load("models/xgb_model.pkl")


app = FastAPI()

# Add CORS middleware
origins = [
    "http://localhost:3000",  # Default React port
    "http://localhost:5173",  # Default Vite port
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Define input structure
class ModelInput(BaseModel):
    features: list[float]

@app.get('/{name}')
def get_name(name: str):
    return {"message": "XGBoost Prediction API is running 🚀"}

@app.post("/predict")
def predict(input_data: ModelInput):
    try:
        data = np.array(input_data.features).reshape(1, -1)  # shape (1, n_features)
        prediction = model.predict(data)[0]
        return {"prediction": float(prediction)}
    except Exception as e:
        return {"error": str(e)}


if __name__ == "__main__":
    uvicorn.run("app:app", host="0.0.0.0", port=8000, reload=True, workers=1)