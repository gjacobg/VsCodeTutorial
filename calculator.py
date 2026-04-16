from fastapi import FastAPI, Request
from fastapi.staticfiles import StaticFiles
from fastapi.responses import JSONResponse
import re

app = FastAPI()

app.mount("/static", StaticFiles(directory="static"), name="static")

@app.post("/api/calc")
async def calc(request: Request):
    data = await request.json()
    expression = data.get("expression", "")
    # Validate expression to allow only numbers, operators, parentheses, and spaces
    if not re.match(r'^[\d\s\+\-\*/\(\)\.]+$', expression):
        return JSONResponse({"error": "Invalid characters in expression"}, status_code=400)
    try:
        result = eval(expression)
        return {"result": result}
    except Exception as e:
        return JSONResponse({"error": str(e)}, status_code=400)

@app.get("/")
async def root():
    return {"message": "Welcome to the Calculator API. Visit /static/index.html for the UI."}
