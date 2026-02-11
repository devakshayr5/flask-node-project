from flask import Flask, request, jsonify

app = Flask(__name__)

@app.route("/", methods=["GET"])
def health():
    return jsonify({"status": "Flask backend running"})

@app.route("/submit", methods=["POST"])
def submit():
    data = request.json
    return jsonify({
        "message": f"Received name={data.get('name')}, email={data.get('email')}"
    })

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)
