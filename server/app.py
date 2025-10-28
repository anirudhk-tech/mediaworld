from flask import Flask
from data.wiki.get_top_pages_in_world_by_date import get_top_pages_in_world_by_date

app = Flask(__name__)

@app.route('/')
def home():
    return "Welcome to MediaWorld!"

@app.route('/get-top-pages-by-country/<year>/<month>/<day>')
def get_top_pages_by_country(year, month, day):
    response = get_top_pages_in_world_by_date(year, month, day)
    return response

if __name__ == '__main__':
    app.run(debug=True, port=8000)