# Servidor local de PLEASE, REGISTER! com Proxy Groq (mesmo sistema do HiWaifu)
# Sem dependências externas — apenas biblioteca padrão do Python 3.
import json
import os
import re
import urllib.error
import urllib.request
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent
HOST = "127.0.0.1"
PORT = int(os.environ.get("PORT", "8772"))

GROQ_URL = "https://api.groq.com/openai/v1/chat/completions"
GROQ_MODELS = [
    "openai/gpt-oss-120b",
    "openai/gpt-oss-20b",
]


def read_env_key(env_path: Path, key_name: str) -> str:
    if not env_path.is_file():
        return ""
    try:
        for raw_line in env_path.read_text(encoding="utf-8", errors="ignore").splitlines():
            line = raw_line.strip()
            if not line or line.startswith("#") or "=" not in line:
                continue
            k, v = line.split("=", 1)
            if k.strip() == key_name:
                return v.strip().strip('"').strip("'")
    except Exception:
        pass
    return ""


def get_groq_key() -> str:
    key = os.environ.get("GROQ_API_KEY", "").strip()
    if key:
        return key
    for candidate in [
        BASE_DIR / ".env",
        BASE_DIR.parent / "Hiwaifu" / ".env",
        BASE_DIR.parent / "Hiwaifu" / "frontend" / ".env.local",
    ]:
        key = read_env_key(candidate, "GROQ_API_KEY")
        if key:
            return key
    return ""


def strip_think_tags(text: str) -> str:
    return re.sub(r"<think>[\s\S]*?</think>", "", text or "", flags=re.IGNORECASE).strip()


def call_groq(system_prompt: str, user_prompt: str, preferred_model: str = "", temperature: float = 0.9, max_tokens: int = 1400):
    api_key = get_groq_key()
    if not api_key:
        raise RuntimeError("GROQ_API_KEY não encontrada no .env local nem em ../Hiwaifu/.env")

    models = []
    if preferred_model and preferred_model not in ("auto", "hiwaifu-auto"):
        models.append(preferred_model)
    for m in GROQ_MODELS:
        if m not in models:
            models.append(m)

    last_err = "Nenhum modelo respondeu"
    effective_max_tokens = max(int(max_tokens or 1200), 1200)
    for model_name in models:
        payload = json.dumps({
            "model": model_name,
            "messages": [
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": user_prompt},
            ],
            "temperature": temperature,
            "max_tokens": effective_max_tokens,
        }).encode("utf-8")

        req = urllib.request.Request(
            GROQ_URL,
            data=payload,
            headers={
                "Authorization": f"Bearer {api_key}",
                "Content-Type": "application/json",
                "User-Agent": "PleaseRegister/1.0",
            },
            method="POST",
        )
        try:
            with urllib.request.urlopen(req, timeout=20) as resp:
                data = json.loads(resp.read().decode("utf-8"))
                content = data.get("choices", [{}])[0].get("message", {}).get("content", "")
                cleaned = strip_think_tags(content)
                if cleaned:
                    return {"text": cleaned, "model": model_name}
        except urllib.error.HTTPError as e:
            err_body = e.read().decode("utf-8", errors="ignore")[:180]
            last_err = f"HTTP {e.code} ({model_name}): {err_body}"
        except Exception as e:
            last_err = f"{model_name}: {e}"

    raise RuntimeError(last_err)


class GameHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(BASE_DIR), **kwargs)

    def _send_json(self, status: int, obj: dict):
        body = json.dumps(obj, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        if self.path == "/api/ai/status":
            has_key = bool(get_groq_key())
            self._send_json(200, {
                "ready": has_key,
                "provider": "groq_hiwaifu",
                "models": GROQ_MODELS,
            })
            return
        return super().do_GET()

    def do_POST(self):
        if self.path == "/api/ai":
            try:
                length = int(self.headers.get("Content-Length", "0"))
                raw = self.rfile.read(length).decode("utf-8")
                body = json.loads(raw) if raw else {}
                result = call_groq(
                    system_prompt=body.get("systemPrompt", ""),
                    user_prompt=body.get("userPrompt", ""),
                    preferred_model=body.get("model", ""),
                    temperature=float(body.get("temperature", 0.9)),
                    max_tokens=int(body.get("maxTokens", 1400)),
                )
                self._send_json(200, result)
            except Exception as e:
                self._send_json(502, {"error": str(e)})
            return
        self.send_error(404, "Endpoint não encontrado")


class ReusableThreadingHTTPServer(ThreadingHTTPServer):
    allow_reuse_address = False


def main():
    os.chdir(BASE_DIR)
    has_key = bool(get_groq_key())
    print("=" * 56, flush=True)
    print("  PLEASE, REGISTER! — Posto de Registro nº 04", flush=True)
    print(f"  Servidor: http://{HOST}:{PORT}", flush=True)
    print(f"  IA Groq (HiWaifu): {'ATIVA' if has_key else 'SEM CHAVE (.env)'}", flush=True)
    print("=" * 56, flush=True)
    httpd = ReusableThreadingHTTPServer((HOST, PORT), GameHandler)
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\nEncerrando servidor...", flush=True)
        httpd.server_close()


if __name__ == "__main__":
    main()
