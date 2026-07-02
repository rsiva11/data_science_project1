import numpy as np
import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score, roc_auc_score
import json

# Set seed for reproducibility
np.random.seed(42)

def generate_synthetic_data(n_samples=2000):
    print(f"Generating {n_samples} realistic patient records...")
    
    # 1. Demographic Features
    age = np.random.randint(18, 85, size=n_samples)
    gender = np.random.choice(['Male', 'Female'], size=n_samples, p=[0.49, 0.51])
    gender_bin = np.where(gender == 'Male', 1, 0)
    
    # 2. Physiological Features
    # Normal and abnormal distributions combined
    bmi = np.random.normal(26.5, 5.5, size=n_samples)
    bmi = np.clip(bmi, 15.0, 48.0) # Clip to realistic ranges
    
    glucose = np.random.normal(95, 25, size=n_samples)
    # Add a right tail for diabetics
    diabetic_tail = np.random.exponential(40, size=n_samples)
    glucose = np.where(np.random.rand(n_samples) > 0.7, glucose + diabetic_tail, glucose)
    glucose = np.clip(glucose, 60.0, 280.0)
    
    cholesterol = np.random.normal(190, 40, size=n_samples)
    chol_tail = np.random.exponential(35, size=n_samples)
    cholesterol = np.where(np.random.rand(n_samples) > 0.75, cholesterol + chol_tail, cholesterol)
    cholesterol = np.clip(cholesterol, 120.0, 320.0)
    
    systolic_bp = np.random.normal(122, 15, size=n_samples)
    systolic_bp = np.where(np.random.rand(n_samples) > 0.8, systolic_bp + np.random.exponential(20, size=n_samples), systolic_bp)
    systolic_bp = np.clip(systolic_bp, 85.0, 200.0)
    
    diastolic_bp = systolic_bp * 0.62 + np.random.normal(5, 5, size=n_samples)
    diastolic_bp = np.clip(diastolic_bp, 50.0, 120.0)
    
    heart_rate = np.random.normal(72, 10, size=n_samples)
    heart_rate = np.clip(heart_rate, 50.0, 110.0)
    
    # 3. Lifestyle & Risk Factors
    smoking = np.random.choice([0, 1], size=n_samples, p=[0.78, 0.22]) # 22% smokers
    alcohol = np.random.choice([0, 1], size=n_samples, p=[0.65, 0.35]) # 35% alcohol consumers
    physical_activity = np.random.randint(0, 300, size=n_samples) # Minutes/week
    diet_quality = np.random.randint(1, 11, size=n_samples) # Scale 1 to 10
    family_history = np.random.choice([0, 1], size=n_samples, p=[0.75, 0.25]) # 25% family history
    
    # 4. Generate Disease Targets probabilistically based on features
    # A. Diabetes: strongly influenced by Glucose, BMI, Age, and Family History
    # Logit formula: log(p/(1-p)) = beta_0 + sum(beta_i * x_i)
    diabetes_logit = (
        -8.5 
        + 0.05 * glucose 
        + 0.08 * bmi 
        + 0.015 * age 
        + 0.8 * family_history 
        - 0.12 * diet_quality
    )
    diabetes_prob = 1 / (1 + np.exp(-diabetes_logit))
    diabetes = np.where(np.random.rand(n_samples) < diabetes_prob, 1, 0)
    
    # B. Hypertension: strongly influenced by BP, BMI, Age, Smoking
    hypertension_logit = (
        -12.0
        + 0.06 * systolic_bp
        + 0.04 * diastolic_bp
        + 0.05 * bmi
        + 0.02 * age
        + 0.5 * smoking
    )
    hypertension_prob = 1 / (1 + np.exp(-hypertension_logit))
    hypertension = np.where(np.random.rand(n_samples) < hypertension_prob, 1, 0)
    
    # C. Heart Disease: influenced by Age, BP, Cholesterol, Smoking, Family History, Diabetes, Hypertension
    heart_disease_logit = (
        -9.5
        + 0.04 * age
        + 0.015 * systolic_bp
        + 0.008 * cholesterol
        + 0.7 * smoking
        + 0.8 * family_history
        + 1.0 * diabetes
        + 0.8 * hypertension
    )
    heart_disease_prob = 1 / (1 + np.exp(-heart_disease_logit))
    heart_disease = np.where(np.random.rand(n_samples) < heart_disease_prob, 1, 0)
    
    # Create DataFrame
    df = pd.DataFrame({
        'PatientID': [f"PT{1000+i}" for i in range(n_samples)],
        'Age': age.astype(int),
        'Gender': gender,
        'BMI': np.round(bmi, 1),
        'Glucose': np.round(glucose, 1),
        'Cholesterol': np.round(cholesterol, 1),
        'SystolicBP': np.round(systolic_bp, 1),
        'DiastolicBP': np.round(diastolic_bp, 1),
        'HeartRate': np.round(heart_rate, 1),
        'Smoking': smoking,
        'Alcohol': alcohol,
        'PhysicalActivity': physical_activity,
        'DietQuality': diet_quality,
        'FamilyHistory': family_history,
        'Diabetes': diabetes,
        'Hypertension': hypertension,
        'HeartDisease': heart_disease
    })
    
    return df

def train_and_eval(df, target, features):
    print(f"\n--- Training Model for {target} ---")
    X = df[features]
    y = df[target]
    
    # Split
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42, stratify=y)
    
    # Train Logistic Regression
    model = LogisticRegression(max_iter=1000)
    model.fit(X_train, y_train)
    
    # Predict
    y_pred = model.predict(X_test)
    y_prob = model.predict_proba(X_test)[:, 1]
    
    # Metrics
    acc = accuracy_score(y_test, y_pred)
    prec = precision_score(y_test, y_pred, zero_division=0)
    rec = recall_score(y_test, y_pred)
    f1 = f1_score(y_test, y_pred)
    roc_auc = roc_auc_score(y_test, y_prob)
    
    print(f"Accuracy:  {acc:.4f}")
    print(f"Precision: {prec:.4f}")
    print(f"Recall:    {rec:.4f}")
    print(f"F1-Score:  {f1:.4f}")
    print(f"ROC-AUC:   {roc_auc:.4f}")
    
    # Model parameters
    coef = dict(zip(features, np.round(model.coef_[0], 5)))
    intercept = round(float(model.intercept_[0]), 5)
    
    print("Model Weights (Coefficients):")
    print(json.dumps(coef, indent=2))
    print(f"Model Intercept: {intercept}")
    
    return {
        'coefficients': coef,
        'intercept': intercept,
        'metrics': {
            'accuracy': round(acc, 4),
            'precision': round(prec, 4),
            'recall': round(rec, 4),
            'f1': round(f1, 4),
            'auc': round(roc_auc, 4)
        }
    }

def main():
    df = generate_synthetic_data()
    
    # Save to CSV
    df.to_csv("healthcare_dataset.csv", index=False)
    print("Dataset saved to 'healthcare_dataset.csv'")
    
    # 1. Diabetes Model Features
    diabetes_features = ['Age', 'BMI', 'Glucose', 'PhysicalActivity', 'DietQuality', 'FamilyHistory']
    diabetes_results = train_and_eval(df, 'Diabetes', diabetes_features)
    
    # 2. Hypertension Model Features
    hypertension_features = ['Age', 'BMI', 'SystolicBP', 'DiastolicBP', 'Smoking']
    hypertension_results = train_and_eval(df, 'Hypertension', hypertension_features)
    
    # 3. Heart Disease Model Features
    heart_disease_features = ['Age', 'SystolicBP', 'Cholesterol', 'Smoking', 'FamilyHistory', 'Diabetes', 'Hypertension']
    heart_disease_results = train_and_eval(df, 'HeartDisease', heart_disease_features)
    
    # Export parameters for JS Dashboard
    js_model_params = {
        'diabetes': diabetes_results,
        'hypertension': hypertension_results,
        'heart_disease': heart_disease_results
    }
    
    print("\n--- JSON Model Parameters for JS Dashboard ---")
    print(json.dumps(js_model_params, indent=2))

if __name__ == "__main__":
    main()
