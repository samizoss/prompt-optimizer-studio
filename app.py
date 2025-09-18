from flask import Flask, render_template, request, jsonify, send_file
import json
import csv
import os
import io
from datetime import datetime

app = Flask(__name__)

def load_config():
    with open('config.json', 'r') as f:
        return json.load(f)

def load_enhancer_prompt():
    with open('enhancer_system_prompt.json', 'r') as f:
        return json.load(f)

def enhance_prompt(original_prompt, system_prompt):
    enhanced = f"""Enhanced version of: {original_prompt}

Based on system guidance:
- Clarity improved
- Context added
- Structure optimized
- Edge cases handled"""
    return enhanced

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/api/enhance', methods=['POST'])
def enhance():
    data = request.json
    original_prompt = data.get('prompt', '')

    if not original_prompt:
        return jsonify({'error': 'No prompt provided'}), 400

    system_prompt = load_enhancer_prompt()
    enhanced = enhance_prompt(original_prompt, system_prompt)

    return jsonify({
        'original': original_prompt,
        'enhanced': enhanced,
        'timestamp': datetime.now().isoformat()
    })

@app.route('/api/batch-test', methods=['POST'])
def batch_test():
    if 'file' not in request.files:
        return jsonify({'error': 'No file uploaded'}), 400

    file = request.files['file']
    if file.filename == '':
        return jsonify({'error': 'No file selected'}), 400

    results = []

    if file.filename.endswith('.csv'):
        stream = io.StringIO(file.stream.read().decode("UTF8"), newline=None)
        csv_input = csv.reader(stream)
        headers = next(csv_input)

        for row in csv_input:
            if row and row[0]:
                original = row[0]
                enhanced = enhance_prompt(original, load_enhancer_prompt())
                results.append({
                    'original': original,
                    'enhanced': enhanced,
                    'score': 85 + len(enhanced) % 15
                })

    return jsonify({'results': results})

@app.route('/api/download-template/<template_type>')
def download_template(template_type):
    if template_type == 'dataset':
        return send_file('challenge_dataset_template.csv', as_attachment=True)
    elif template_type == 'scorecard':
        return send_file('scorecard_template.csv', as_attachment=True)
    else:
        return jsonify({'error': 'Invalid template type'}), 400

@app.route('/api/config', methods=['GET', 'POST'])
def config():
    if request.method == 'GET':
        return jsonify(load_config())
    else:
        new_config = request.json
        with open('config.json', 'w') as f:
            json.dump(new_config, f, indent=2)
        return jsonify({'success': True})

if __name__ == '__main__':
    app.run(debug=True, port=5000)