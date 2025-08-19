document.addEventListener('DOMContentLoaded', () => {
    const storyInput = document.getElementById('story-input');
    const generateBtn = document.getElementById('generate-btn');
    const resultText = document.getElementById('result-text');

    // The backend server will run on http://127.0.0.1:8000
    const API_URL = 'http://127.0.0.1:8000/api/generate';

    generateBtn.addEventListener('click', async () => {
        const inputText = storyInput.value;
        if (!inputText.trim()) {
            alert('请输入一些内容开始！');
            return;
        }

        // Disable button and show a loading message to improve user experience
        generateBtn.disabled = true;
        generateBtn.textContent = 'AI 正在努力创作中...';
        resultText.textContent = ''; // Clear previous results

        try {
            const response = await fetch(API_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ text: inputText }),
            });

            if (!response.ok) {
                // Try to parse error from backend, if any
                let errorData;
                try {
                    errorData = await response.json();
                } catch (e) {
                    errorData = null;
                }
                const errorDetail = errorData ? JSON.stringify(errorData) : await response.text();
                throw new Error(`HTTP 错误! 状态: ${response.status}. 详情: ${errorDetail}`);
            }

            const data = await response.json();
            resultText.textContent = data.generated_text;

        } catch (error) {
            console.error('调用API时出错:', error);
            resultText.textContent = `发生错误，无法生成内容。\n请确保后端服务正在本地 8000 端口运行，并在浏览器的开发者工具中查看控制台日志以获取详细信息。\n\n错误信息: ${error.message}`;
        } finally {
            // Re-enable the button and restore its text
            generateBtn.disabled = false;
            generateBtn.textContent = '生成续写';
        }
    });
});
