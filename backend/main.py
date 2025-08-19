from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import time

# Pydantic model for the request body
class GenerateRequest(BaseModel):
    text: str

app = FastAPI(
    title="AI 网文写作助手后端",
    description="为AI网文写作助手提供API服务。",
    version="0.0.1",
)

# Configure CORS
# For MVP, allow all origins. In production, this should be restricted.
origins = ["*"]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/", tags=["通用"])
def read_root():
    """
    根路径，用于检查服务是否正在运行。
    """
    return {"message": "欢迎使用 AI 网文写作助手后端！"}

@app.post("/api/generate", tags=["AI 功能"])
def generate_text(request: GenerateRequest):
    """
    接收用户文本并模拟AI生成续写内容。
    在实际应用中，这里会调用真正的大语言模型API。
    """
    # 模拟网络和模型计算延迟
    time.sleep(1)

    # 模拟AI的续写回应
    continuation = " [AI续写]...然后，一道闪电划破天际，照亮了主角坚毅的脸庞。"

    return {"generated_text": request.text + continuation}
