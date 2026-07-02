# Healthcare Data Analysis & Disease Prediction System

Welcome to the **Healthcare Data Analysis & Disease Prediction System**! This is a complete data science internship project designed to analyze patient health records, visualize critical clinical distributions, and predict risks for multiple health conditions (Diabetes, Hypertension, Heart Disease) using machine learning.

The system is split into two primary components:
1. **Interactive Web Dashboard & Predictor**: A premium client-side web application for real-time visualization and risk assessment.
2. **Python Data Science Pipeline**: A script containing dataset generation, exploratory data analysis (EDA), and machine learning model training/evaluation.

## Project Structure
- `index.html`: The main web dashboard user interface.
- `style.css`: A premium dark-themed, glassmorphic stylesheet for the dashboard.
- `app.js`: Logic for data rendering, Chart.js visualizations, and ML predictor engines.
- `train_models.py`: Python script for training, evaluating, and exporting machine learning models.
- `healthcare_dataset.csv`: Pre-generated dataset of patient clinical records.

---

## 1. Web Dashboard Features
- **Key Health Indicators**: High-level statistical summaries (prevalence, average BMI, average age).
- **Patient Data Explorer**: Interactive tables to browse through clinical patient records.
- **Dynamic Distributions**: Charts plotting distributions of Systolic/Diastolic Blood Pressure, Glucose levels, BMI, and Age.
- **Risk Correlation Heatmap**: Interactive display of feature correlations.
- **Disease Predictor Engine**: An interactive form utilizing trained machine learning parameters (Logistic Regression and Decision Trees) to predict risks for Diabetes, Hypertension, and Heart Disease, offering customized lifestyle suggestions.

---

## 2. Python Data Science Pipeline (`train_models.py`)
This script uses standard Python data science libraries (`pandas`, `numpy`, `scikit-learn`, `matplotlib`, `seaborn`) to:
1. Generate a realistic synthetic dataset (`healthcare_dataset.csv`) modeling clinical variables.
2. Perform Exploratory Data Analysis (EDA) and save visualization plots.
3. Train prediction models:
   - **Diabetes Risk**: Trained using Logistic Regression.
   - **Heart Disease Risk**: Trained using Logistic Regression / Random Forest.
   - **Hypertension Risk**: Modeled using Clinical Thresholds and Decision Trees.
4. Print model evaluation metrics: Accuracy, Precision, Recall, F1-Score, and ROC-AUC.
5. Save the models and print model weights/coefficients.

## 3. Retrieval-Augmented Generation (RAG) AI Chatbot
The dashboard includes an **AI-powered clinical chatbot** implementing a complete RAG system. It is designed to assist patient queries by retrieving relevant clinical guidelines and generating context-aware answers.

### Architecture & Features
- **Knowledge Base (`medical_knowledge.json`)**: Structured database of official clinical guidelines for Hypertension, Diabetes, and Cardiovascular risks (e.g. from AHA, ADA, ACC).
- **Retrieval Engine (TF-IDF & Cosine Similarity)**: When a query is entered, the engine vectorizes the input and retrieves the most mathematically similar clinical guidelines.
- **Generator (Dual Integration)**:
  - **Gemini Pro (API)**: Generates detailed clinical answers if the `GEMINI_API_KEY` is present.
  - **Local Heuristics (NLP Synthesis)**: Dynamically parses retrieved guidelines and patient vitals locally to synthesize responses.
- **Source Citation UI**: Displays the retrieved guideline sections (collapsible) and relevance scores below the bot's messages.
- **Client-Side Fallback**: If the Python server is offline, the chatbot automatically falls back to an in-browser token matching retriever and local synthesizer, keeping the system fully functional offline.

---

## Installation & Setup

### 1. Install Dependencies
Install Flask and standard Python data science libraries:
```bash
pip install flask numpy pandas scikit-learn google-generativeai
```

### 2. Configure Gemini API Key (Optional)
To use the advanced Gemini Pro generator, set your API key as an environment variable:
- **Windows (Command Prompt)**: `set GEMINI_API_KEY="your-key-here"`
- **Windows (PowerShell)**: `$env:GEMINI_API_KEY="your-key-here"`

### 3. Run the RAG Flask Server
Start the Python backend:
```bash
python server.py
```
*Note: The frontend will auto-detect the backend status and change its status indicator from "Client-Side Fallback" to "Python Backend".*

### 4. Running the Web Dashboard & Pipeline
- **Web App**: Open `index.html` in any browser.
- **Pipeline Training**: Run `python train_models.py` to regenerate scikit-learn weights.

