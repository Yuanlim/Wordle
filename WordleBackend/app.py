import os
from flask import Flask, jsonify, request
from flask_sqlalchemy import SQLAlchemy
from pydantic import ValidationError
from sqlalchemy import desc, func, select

# Load environment variables
from dotenv import load_dotenv

from dto.errorDto import errorDto
from dto.wordDto import GetDateWordDto
from table.todayWord import TodayWord
from table.wordleWord import WordleWord

load_dotenv("./secret.env")

app = Flask(__name__)

# Access the secret key from the environment variable
app.config["SECRET_KEY"] = os.environ.get("SECRET_KEY")

# configure the MySQL database, relative to the app instance folder
app.config["SQLALCHEMY_DATABASE_URI"] = os.environ.get("SQLALCHEMY_DATABASE_URI")

db = SQLAlchemy(app)


@app.get("/randomWord")
def randomWord():
    
    # Random word query
    stmt = select(WordleWord).order_by(func.random()).limit(1)
    
    # Execute query
    result = db.session.execute(stmt).scalar_one()

    # Response word in json
    return jsonify({"word": result.word}), 200


@app.get("/historyWord")
def historyWord():
    
    # Get json request data
    jsonData = request.get_json(force=True, silent=True)
    
    try:
        data: GetDateWordDto = GetDateWordDto.model_validate(jsonData)
        data.additionalConstraint()
    except (ValidationError, Exception) as e:
        if (isinstance(e, ValidationError)):
            error_list = e.errors()
            error = error_list[0]
            
            return jsonify(errorDto(
                    route="/historyWord", 
                    title="Request body error", 
                    message=str(f"{error['loc']}: {error['msg']}"), 
                    statusCode=400
                )), 400
        else:
            
            return jsonify(errorDto(
                    route="/historyWord", 
                    title="Request body error", 
                    message=str(e), 
                    statusCode=400
                )), 400
    
    # Include relation table
    stmt = select(TodayWord.date, WordleWord.word).join(WordleWord, TodayWord.word_id == WordleWord.id)
    
    if data.sortBy is not None:
        # Sort by date
        if data.sortBy == "date":
            # Descending
            if data.sortingIn == "desc":
                stmt = stmt.order_by(desc(TodayWord.date))
            # Ascending
            else: 
                stmt = stmt.order_by(TodayWord.date)
        # Sort by alphabet
        else:
            # Descending
            if data.sortingIn == "desc":
                stmt = stmt.order_by(desc(WordleWord.word))
            # Ascending
            else: 
                stmt = stmt.order_by(WordleWord.word)
    else:
        stmt = stmt.where(TodayWord.date == data.specificDate)
    
    result = db.session.execute(stmt).all()
    
    # Organize response
    resp = [{
            "word": row.word, 
            "date": row.date
        } for row in result
        ]
    
        
    return jsonify(resp), 200
        

if __name__ == "__main__":
    app.run(debug=True)
