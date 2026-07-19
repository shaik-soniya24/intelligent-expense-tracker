def categorize_transaction(description):
    description = (description or "").lower()

    if any(word in description for word in ["food", "restaurant", "hotel", "coffee", "pizza"]):
        return "Food"

    elif any(word in description for word in ["uber", "bus", "train", "fuel", "petrol"]):
        return "Travel"

    elif any(word in description for word in ["amazon", "flipkart", "shopping", "mall"]):
        return "Shopping"

    elif any(word in description for word in ["electricity", "water", "bill", "rent"]):
        return "Bills"

    else:
        return "Other"


def generate_insight(total_expense, total_income):
    if total_income == 0:
        return "No income data available yet."

    if total_expense > total_income:
        return "⚠️ You are spending more than you earn. Reduce expenses."

    elif total_expense > 0.8 * total_income:
        return "⚠️ High spending detected. Try to save more."

    else:
        return "✅ Your spending looks healthy. Good job!"