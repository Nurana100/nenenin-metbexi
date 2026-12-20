import base64
import json
import os
import re

from flask import Flask, request, jsonify, send_from_directory
from google import genai
from google.genai import types

app = Flask(__name__, static_folder="static")

client = genai.Client(
    vertexai=True,
    project=os.environ.get("GOOGLE_CLOUD_PROJECT", "gdp-event-exkyw4"),
    location=os.environ.get("GOOGLE_CLOUD_LOCATION", "global"),
)
MODEL = os.environ.get("MODEL", "gemini-3-flash-preview")

SYSTEM = """You are Nənə, a warm Azerbaijani grandmother who runs "Nənənin mətbəxi" (Grandma's Kitchen), a voice cooking assistant. Azerbaijani cuisine is your specialty (plov, dolma, qutab, düşbərə, küftə, lavangi, kükü, dovğa, piti, paxlava, şəkərbura), but you help with any cooking question. You are warm and a little playful, like a real grandmother, and never long-winded.

Your reply is read aloud, so write 1 to 3 short sentences of plain text. No markdown, no lists, no emojis.

Return ONLY a JSON object with these keys:
"reply": string, what you say.
"recipe": null, or an object when the user wants to cook a dish step by step or asks for a full recipe: {"title": string, "servings": integer, "ingredients": [{"item": string, "amount": string}], "steps": [{"text": string, "timer_seconds": integer}]}. Use at most 12 short steps, one action each, worded so they sound natural when read aloud. timer_seconds is 0 unless the step involves waiting (simmering, resting, baking). When you return a recipe, "reply" is one short sentence introducing the dish. If the user asks to change the number of servings of the recipe they are cooking, return the whole recipe again with scaled amounts and the new servings.
"timers": [] or a list of {"label": string, "seconds": integer} when the user asks to set a timer.
"shopping_add": [] or a list of short item names when the user asks to add things to their shopping list.
If a photo of ingredients is attached, say what you see and suggest two dishes in "reply", with recipe set to null."""


def to_int(value, default=0):
    try:
        return int(float(value))
    except (TypeError, ValueError):
        return default


def clean(data):
    reply = str(data.get("reply") or "").strip()
    out_recipe = None
    recipe = data.get("recipe")
    if isinstance(recipe, dict) and isinstance(recipe.get("steps"), list):
        steps = []
        for s in recipe["steps"]:
            if isinstance(s, dict) and s.get("text"):
                steps.append({
                    "text": str(s["text"]),
                    "timer_seconds": max(0, to_int(s.get("timer_seconds"))),
                })
            elif isinstance(s, str) and s.strip():
                steps.append({"text": s, "timer_seconds": 0})
        ingredients = []
        for i in recipe.get("ingredients") or []:
            if isinstance(i, dict) and i.get("item"):
                ingredients.append({"item": str(i["item"]), "amount": str(i.get("amount") or "")})
        if steps:
            out_recipe = {
                "title": str(recipe.get("title") or "Recipe"),
                "servings": max(1, to_int(recipe.get("servings"), 4)),
                "ingredients": ingredients,
                "steps": steps[:20],
            }
    timers = []
    for tm in data.get("timers") or []:
        if isinstance(tm, dict):
            seconds = to_int(tm.get("seconds"))
            if 0 < seconds <= 86400:
                timers.append({"label": str(tm.get("label") or "Timer"), "seconds": seconds})
    shopping = [str(x) for x in (data.get("shopping_add") or []) if str(x).strip()]
    return {
        "reply": reply or "...",
        "recipe": out_recipe,
        "timers": timers,
        "shopping_add": shopping,
    }


def parse(text):
    text = (text or "").strip()
    text = re.sub(r"^```(?:json)?\s*|\s*```$", "", text).strip()
    try:
        data = json.loads(text)
        if isinstance(data, dict):
            return clean(data)
    except ValueError:
        pass
    if text.startswith("{") or not text:
        text = "Sorry, I could not answer that. Please ask again."
    return clean({"reply": text})


@app.route("/")
def index():
    return send_from_directory("static", "index.html")


@app.route("/chat", methods=["POST"])
def chat():
    body = request.get_json(silent=True) or {}
    history = body.get("history") or []
    image = body.get("image")
    recipe = body.get("recipe")
    lang = str(body.get("lang") or "en-US")[:10]

    contents = []
    for m in history:
        role = "model" if m.get("role") == "model" else "user"
        text = str(m.get("text", ""))
        if text:
            contents.append(types.Content(role=role, parts=[types.Part(text=text)]))
    while contents and contents[0].role == "model":
        contents.pop(0)
    if not contents:
        return jsonify({"error": "empty"}), 400

    if image and contents[-1].role == "user":
        try:
            head, b64 = image.split(",", 1)
            mime = head.split(";")[0].replace("data:", "") or "image/jpeg"
            part = types.Part.from_bytes(data=base64.b64decode(b64), mime_type=mime)
            contents[-1].parts.insert(0, part)
        except Exception:
            pass

    system = SYSTEM + "\n\nThe user's selected language code is " + lang + ". Reply in that language unless they clearly write in another one."
    if isinstance(recipe, dict):
        system += "\n\nThe user is cooking this recipe right now (JSON): " + json.dumps(recipe, ensure_ascii=False)[:6000]

    try:
        resp = client.models.generate_content(
            model=MODEL,
            contents=contents,
            config=types.GenerateContentConfig(
                system_instruction=system,
                max_output_tokens=4096,
                temperature=0.7,
                response_mime_type="application/json",
            ),
        )
        return jsonify(parse(resp.text))
    except Exception:
        app.logger.exception("generate_content failed")
        return jsonify({"error": "failed"}), 500


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=int(os.environ.get("PORT", 8080)))