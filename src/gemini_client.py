"""Gọi Gemini API bằng thư viện chuẩn. Key chỉ đọc từ biến môi trường GEMINI_API_KEY."""

from __future__ import annotations

import datetime as dt
import json
import os
import time
import urllib.error
import urllib.request

BASE = "https://generativelanguage.googleapis.com/v1beta/models"
RETRYABLE = {429, 500, 502, 503, 504}


def generate_json(model: str, prompt: str, *, timeout: int = 60, attempts: int = 3) -> dict:
    """Trả về câu trả lời nguyên văn kèm phiên bản mô hình và thời điểm gọi."""
    key = os.environ.get("GEMINI_API_KEY")
    if not key:
        raise SystemExit("Thiếu biến môi trường GEMINI_API_KEY (không ghi key vào mã nguồn).")
    body = json.dumps(
        {
            "contents": [{"role": "user", "parts": [{"text": prompt}]}],
            "generationConfig": {"temperature": 0, "responseMimeType": "application/json"},
        }
    ).encode()
    last_error = ""
    for attempt in range(attempts):
        req = urllib.request.Request(
            f"{BASE}/{model}:generateContent",
            data=body,
            headers={"Content-Type": "application/json", "x-goog-api-key": key},
        )
        try:
            with urllib.request.urlopen(req, timeout=timeout) as resp:
                data = json.load(resp)
            parts = data["candidates"][0].get("content", {}).get("parts", [])
            return {
                "text": "".join(p.get("text", "") for p in parts if not p.get("thought")),
                "model_version": data.get("modelVersion", model),
                "called_at": dt.datetime.now(dt.timezone.utc).isoformat(timespec="seconds"),
            }
        except urllib.error.HTTPError as exc:
            last_error = f"HTTP {exc.code}"
            if exc.code not in RETRYABLE:
                break
        except (urllib.error.URLError, TimeoutError, KeyError, IndexError) as exc:
            last_error = type(exc).__name__
        time.sleep(8 * (attempt + 1))
    raise RuntimeError(f"Gọi {model} thất bại: {last_error}")
