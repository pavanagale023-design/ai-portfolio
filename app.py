from flask import Flask, render_template, request, redirect
import sqlite3

app = Flask(__name__)

projects = [

    {
        "title":"AI Chatbot",
        "description":"AI based assistant using Python and Machine Learning."
    },

    {
        "title":"Data Analytics Dashboard",
        "description":"Interactive dashboard using Power BI and Python."
    },

    {
        "title":"ML Prediction System",
        "description":"Machine learning model for prediction and analytics."
    }

]

@app.route('/')
def home():
    return render_template('index.html', projects=projects)

@app.route('/login', methods=['GET', 'POST'])
def login():

    if request.method == 'POST':

        username = request.form['username']
        password = request.form['password']

        conn = sqlite3.connect('users.db')

        cursor = conn.cursor()

        cursor.execute(
            "SELECT * FROM users WHERE username=? AND password=?",
            (username, password)
        )

        user = cursor.fetchone()

        conn.close()

        if user:
            return render_template('dashboard.html')

        else:
            return "Invalid Username or Password"

    return render_template('login.html')

@app.route('/signup', methods=['GET', 'POST'])
def signup():

    if request.method == 'POST':

        username = request.form['username']
        email = request.form['email']
        password = request.form['password']

        conn = sqlite3.connect('users.db')

        cursor = conn.cursor()

        cursor.execute(
            "INSERT INTO users (username, email, password) VALUES (?, ?, ?)",
            (username, email, password)
        )

        conn.commit()
        conn.close()

        return redirect('/login')

    return render_template('signup.html')

if __name__ == '__main__':
    app.run(debug=True)