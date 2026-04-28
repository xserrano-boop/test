from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles
from fastapi.responses import HTMLResponse
from pydantic import BaseModel
import math
from pathlib import Path

app = FastAPI()

# Mount static files
static_dir = Path(__file__).parent / "static"
static_dir.mkdir(exist_ok=True)
app.mount("/static", StaticFiles(directory=str(static_dir)), name="static")

class CalcRequest(BaseModel):
    expression: str

@app.get("/", response_class=HTMLResponse)
async def read_root():
    return (static_dir / "index.html").read_text(encoding="utf-8")

@app.post("/api/calc")
async def calculate(request: CalcRequest):
    try:
        # Safely evaluate the expression
        result = eval(request.expression, {"__builtins__": {}}, {"pi": math.pi, "sqrt": math.sqrt, "pow": math.pow})
        return {"result": result, "error": None}
    except Exception as e:
        return {"result": None, "error": str(e)}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="127.0.0.1", port=9000)

