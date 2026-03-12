# tests/test_app.py
import pytest
from app import app

@pytest.fixture
def client():
    """A test client for the app."""
    # Configure the app for testing
    app.config.update({"TESTING": True})
    with app.test_client() as client:
        yield client # This client can be used in tests

def testRandomRoute(client):
    response = client.get('/randomWord')
    assert response.status_code == 200
    print(f"\n{response.json}")
    

def testInValidHistoryWord(client):
    data = {
        "shownLimit": 1,
        "sortingIn": "asc",
        "sortBy": None,
        "specificDate": None
    }
    response = client.get('/historyWord', json=data)
    assert response.status_code == 400
    # assert response.json == { "route":"/historyWord", 
    #             "title": "Request body error", 
    #             "message": "You must either provide sortBy/specificDate", 
    #             "statusCode": 400
    #             }
    print(response.json)


def testValidHistoryWord(client):
    data = {
        "shownLimit": 1,
        "sortingIn": "desc",
        "sortBy": None,
        "specificDate": "2026-03-11"
    }
    response = client.get('/historyWord', json=data)
    assert response.status_code == 200
    print(response.json)

