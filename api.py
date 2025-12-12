from flask import Flask, request, jsonify
import joblib
from flask_cors import CORS

app = Flask(__name__)
CORS(app)
model = joblib.load("risk_model.pkl")
vectorizer = joblib.load("vectorizer.pkl")

@app.route("/predict", methods=["POST"])
def predict():
    message = request.json["message"]
    X = vectorizer.transform([message])
    prediction = model.predict(X)[0]
    return jsonify({"prediction": prediction})

app.run(port=5000)
