import random

def predict_risk(age, income, loan_amount, credit_score, months_employed):
    # Simple logic: more risk if income is low vs loan, score is low, or age is too young
    income_coverage = income / (loan_amount + 1e-6)
    risk_score = 0

    if income_coverage < 2:
        risk_score += 1
    if credit_score < 550:
        risk_score += 2
    elif credit_score < 650:
        risk_score += 1
    if age < 22:
        risk_score += 1
    if months_employed < 6:
        risk_score += 1

    if risk_score >= 3:
        return "High", risk_score
    elif risk_score >= 1:
        return "Medium", risk_score
    else:
        return "Low", risk_score
