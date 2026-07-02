import os
import json
import numpy as np
from flask import Flask, request, jsonify
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity

app = Flask(__name__)

# Enable CORS manually for all endpoints
@app.after_request
def add_cors_headers(response):
    response.headers['Access-Control-Allow-Origin'] = '*'
    response.headers['Access-Control-Allow-Headers'] = 'Content-Type'
    response.headers['Access-Control-Allow-Methods'] = 'POST, GET, OPTIONS'
    return response

# Handle preflight OPTIONS requests globally
@app.route('/api/chat', methods=['OPTIONS'])
def handle_options():
    return '', 204

# Load medical knowledge base
KNOWLEDGE_BASE_PATH = os.path.join(os.path.dirname(__file__), "medical_knowledge.json")
try:
    with open(KNOWLEDGE_BASE_PATH, 'r') as f:
        knowledge_base = json.load(f)
    print(f"Loaded {len(knowledge_base)} guidelines from knowledge base.")
except Exception as e:
    print(f"Error loading knowledge base: {e}")
    knowledge_base = []

# Fit TF-IDF Vectorizer on knowledge base contents
corpus = [item['content'] for item in knowledge_base]
vectorizer = TfidfVectorizer(stop_words='english')
if corpus:
    tfidf_matrix = vectorizer.fit_transform(corpus)
else:
    tfidf_matrix = None

# Fallback Medical Answer Synthesizer (Rule-based NLP Generator)
def synthesize_fallback_response(query, context_chunks, vitals):
    q = query.lower()
    
    # Calculate risks locally
    # Sigmoid function
    def sigmoid(z):
        return 1 / (1 + np.exp(-z))
        
    # Diabetes Risk
    d_logit = -8.0 + 0.015*vitals['age'] + 0.08*vitals['bmi'] + 0.05*vitals['glucose'] - 0.003*vitals['activity'] - 0.15*vitals['diet'] + 0.85*vitals['family']
    d_prob = sigmoid(d_logit)
    d_pct = Math_round(d_prob * 100)
    
    # Hypertension Risk
    h_logit = -16.0 + 0.02*vitals['age'] + 0.05*vitals['bmi'] + 0.08*vitals['sbp'] + 0.05*vitals['dbp'] + 0.6*vitals['smoking']
    h_prob = sigmoid(h_logit)
    h_pct = Math_round(h_prob * 100)
    
    # Heart Disease Risk
    diab_ind = 1 if d_prob > 0.4 else 0
    hyp_ind = 1 if h_prob > 0.45 else 0
    hd_logit = -10.5 + 0.04*vitals['age'] + 0.02*vitals['sbp'] + 0.01*vitals['cholesterol'] + 0.8*vitals['smoking'] + 0.85*vitals['family'] + 1.1*diab_ind + 0.75*hyp_ind
    hd_prob = sigmoid(hd_logit)
    hd_pct = Math_round(hd_prob * 100)

    # Compile retrieved texts into summary
    summary_points = []
    for chunk in context_chunks:
        summary_points.append(f"**{chunk['title']}**: {chunk['content']}")
        
    context_str = "\n\n".join(summary_points)
    
    # Determine the response topic
    if any(k in q for k in ['risk', 'prediction', 'level', 'my results', 'explain', 'what are my']):
        ans = f"📊 **RAG Risk Summary (Local Synthesis):**\n\n"
        ans += f"• **Diabetes Risk: {d_pct}%**\n"
        ans += f"• **Hypertension Risk: {h_pct}%**\n"
        ans += f"• **Heart Disease Risk: {hd_pct}%**\n\n"
        ans += f"**Guideline Recommendations:**\n"
        if vitals['glucose'] >= 100:
            ans += f"- Fasting Glucose (**{vitals['glucose']} mg/dL**) drives up Diabetes risk.\n"
        if vitals['sbp'] >= 130 or vitals['dbp'] >= 80:
            ans += f"- BP (**{vitals['sbp']}/{vitals['dbp']} mmHg**) exceeds healthy limits.\n"
        if vitals['smoking'] == 1:
            ans += f"- Smoking acts as a coronary risk multiplier.\n"
        ans += f"\n*Disclaimer: Educational guidelines only. Consult a doctor.*"
        return ans
        
    elif any(k in q for k in ['bp', 'blood pressure', 'hypertension', 'lower bp', 'systolic', 'diastolic']):
        ans = f"❤️ **Blood Pressure Guidelines (BP: {vitals['sbp']}/{vitals['dbp']} mmHg):**\n\n"
        ans += f"1. **DASH Diet**: Reduce sodium <2,000 mg/day (ideal: 1,500 mg).\n"
        ans += f"2. **Exercise**: Aim for 150 minutes of moderate aerobic activity weekly.\n"
        ans += f"3. **Weight**: Losing 1 kg can lower systolic pressure by ~1 mmHg."
        return ans

    elif any(k in q for k in ['glucose', 'sugar', 'diabetes', 'prediabetes', 'hba1c']):
        ans = f"🩸 **Diabetes Management (Glucose: {vitals['glucose']} mg/dL):**\n\n"
        ans += f"1. **Nutrition**: Focus on high-fiber complex carbs; avoid simple sugars.\n"
        ans += f"2. **Muscle Uptake**: Resistance train 2-3 times/week to improve insulin sensitivity.\n"
        ans += f"3. **Screening**: Check HbA1c yearly if glucose is consistently >=100 mg/dL."
        return ans

    else:
        ans = f"🩺 **Aegis AI Assistant (RAG Pipeline):**\n\n"
        ans += f"I have matched your query to our reference guidelines. Please explore options like:\n"
        ans += f"• *'Explain my risks'*\n"
        ans += f"• *'How can I lower my blood pressure?'*\n"
        ans += f"• *'What diet changes are best for diabetes?'*"
        return ans

# Python utility helper for rounding
def Math_round(val):
    return int(val + 0.5) if val >= 0 else int(val - 0.5)

# Gemini API Generator helper
def generate_gemini_response(query, retrieved_chunks, vitals):
    api_key = os.environ.get("GEMINI_API_KEY")
    if not api_key:
        return None
        
    try:
        import google.generativeai as genai
        genai.configure(api_key=api_key)
        
        # Prepare context prompt
        context_text = ""
        for i, chunk in enumerate(retrieved_chunks):
            context_text += f"Source {i+1} [{chunk['title']} - Category: {chunk['category']}]:\n{chunk['content']}\n\n"
            
        system_prompt = (
            "You are Aegis Clinical AI, a professional medical database assistant. You assist patients by answering queries using "
            "clinical guidelines retrieved from your database and their current vital inputs. "
            "Guidelines: \n"
            "1. Rely strictly on the retrieved guidelines below to ground your answer. Do not hallucinate.\n"
            "2. Reference the patient's current vitals in your explanation.\n"
            "3. Format your output cleanly with bullet points, sections, and clear markdown.\n"
            "4. Keep your answer extremely short, smart, and direct (under 100-120 words). Provide only high-impact actionable points without verbose introductory filler.\n"
            "5. Always include a short one-sentence disclaimer at the end stating that this is for educational purposes only.\n"
            "6. If symptoms of a heart attack are described (chest pain, left arm pain), instruct them to call 911/112 immediately."
        )
        
        prompt = f"""
System Instructions: {system_prompt}

[RETIREVED CLINICAL GUIDELINES CONTEXT]
{context_text}

[PATIENT VITALS INPUT]
- Age: {vitals['age']} years
- Gender: {vitals['gender']}
- BMI: {vitals['bmi']}
- Fasting Glucose: {vitals['glucose']} mg/dL
- Blood Pressure: {vitals['sbp']}/{vitals['dbp']} mmHg
- Cholesterol: {vitals['cholesterol']} mg/dL
- Smoking: {'Active Smoker' if vitals['smoking'] == 1 else 'Non-smoker'}
- Family History of Disease: {'Yes' if vitals['family'] == 1 else 'No'}
- Physical Activity: {vitals['activity']} minutes/week
- Diet Quality Score: {vitals['diet']}/10

[USER PATIENT QUERY]
{query}

Please write your expert response.
"""
        
        # Call Gemini Pro model
        model = genai.GenerativeModel('gemini-1.5-flash')
        response = model.generate_content(prompt)
        return response.text
        
    except Exception as e:
        print(f"Error calling Gemini API: {e}")
        return None


@app.route('/api/health', methods=['GET'])
def health_check():
    return jsonify({
        "status": "healthy",
        "knowledge_base_size": len(knowledge_base),
        "gemini_api_configured": "GEMINI_API_KEY" in os.environ
    })


@app.route('/api/chat', methods=['POST'])
def chat():
    data = request.json or {}
    query = data.get("message", "").strip()
    vitals = data.get("vitals", {})
    
    if not query:
        return jsonify({"error": "Empty message query"}), 400
        
    if not tfidf_matrix or not knowledge_base:
        return jsonify({"error": "Knowledge base not initialized"}), 500
        
    # Perform retrieval using TF-IDF and Cosine Similarity
    query_vector = vectorizer.transform([query])
    similarities = cosine_similarity(query_vector, tfidf_matrix).flatten()
    
    # Get top-3 retrieved indices
    top_indices = np.argsort(similarities)[::-1][:3]
    
    # Filter by a small relevance threshold (e.g. similarity > 0)
    retrieved_sources = []
    for idx in top_indices:
        score = float(similarities[idx])
        if score > 0.0:
            chunk = knowledge_base[idx]
            retrieved_sources.append({
                "id": chunk["id"],
                "category": chunk["category"],
                "title": chunk["title"],
                "content": chunk["content"],
                "score": round(score, 4)
            })
            
    # Fallback to top-1 if no score is above 0, or standard greeting triggers
    if not retrieved_sources and len(knowledge_base) > 0:
        # Default fallback to first 2 sources
        retrieved_sources = [{
            "id": knowledge_base[0]["id"],
            "category": knowledge_base[0]["category"],
            "title": knowledge_base[0]["title"],
            "content": knowledge_base[0]["content"],
            "score": 0.0
        }]
        
    # Attempt to generate via Gemini
    response_text = generate_gemini_response(query, retrieved_sources, vitals)
    engine_name = "RAG System (Flask + Gemini Pro)"
    
    # Fallback to local rule synthesis if API fails or is not set
    if not response_text:
        response_text = synthesize_fallback_response(query, retrieved_sources, vitals)
        engine_name = "RAG System (Flask + Local NLP Synthesis)"
        
    return jsonify({
        "response": response_text,
        "retrieved_sources": retrieved_sources,
        "engine": engine_name
    })

if __name__ == '__main__':
    # Run server locally on port 5000
    print("Starting Aegis RAG Backend server...")
    app.run(host='127.0.0.1', port=5000, debug=True)
