import os
from flask import Flask, jsonify
from mysql.connector import connect, Error
from flask_cors import CORS


app = Flask(__name__)
CORS(app)

def connection():
    return mysql.connector.connect (
        host = "127.0.0.1",
        user = "root",
        password =" smailia",
        database ="negozio"
    )

DB_HOST = os.environ.get("DB_HOST", "127.0.0.1")
DB_USER = os.environ.get("DB_USER", "root")
DB_PASSWORD = os.environ.get("DB_PASSWORD")
DB_NAME = os.environ.get("DB_NAME", "negozio")

@app.route('/api/prodotti', methods=['GET'])
def get_prodotti():
    try:
        with connect(
            host=DB_HOST,
            user=DB_USER,
            password=DB_PASSWORD,
            database=DB_NAME
        ) as connection:
            cursor = connection.cursor()
            cursor.execute("SELECT id, nome, prezzo, prezzo * 1.22 AS prezzo_ivato FROM prodotti")
            righe = cursor.fetchall()
            prodotti = [{
                "id": r[0],
                "nome": r[1], 
                "prezzo": float(r[2]), 
                "prezzo_ivato": float(r[3])
            }
                for r in righe
            ]
            cursor.close()
        return jsonify(prodotti)
    except Error as e:
        print(e)
        return jsonify({"errore": "Errore di connessione al database"}), 500

if __name__ == '__main__':
    app.run(debug=True)