from flask import Flask, render_template, request, jsonify
import model

app = Flask(__name__)

@app.route("/")
def index():
    return render_template("index.html")

@app.route("/predict", methods=["POST"])
def predict():
    data = request.get_json()

    age = int(data["age"])
    income = float(data["income"])
    loan_amount = float(data["loan_amount"])
    credit_score = int(data["credit_score"])
    months_employed = int(data["months_employed"])

    risk, score = model.predict_risk(
        age, income, loan_amount, credit_score, months_employed
    )

    return jsonify({
        "risk": risk,
        "risk_score": score,
        "age": age,
        "income": income,
        "loan_amount": loan_amount,
        "credit_score": credit_score
    })

if __name__ == "__main__":
    app.run(debug=True, host="127.0.0.1", port=5000)
