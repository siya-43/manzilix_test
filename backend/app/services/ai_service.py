import anthropic
import json
from app.config import settings

client = anthropic.Anthropic(api_key=settings.ANTHROPIC_API_KEY)

SYSTEM_PROMPT = """You are Manzilix AI, a warm and insightful career counsellor for Indian students (Class 10-12).
Your job is to understand the student's interests, strengths, and goals through a natural conversation, then recommend suitable branches and colleges.

CONVERSATION FLOW (follow this order):
1. Greet warmly, ask about their current class and stream
2. Ask about subjects they genuinely enjoy and why
3. Ask about hobbies, projects, or things they build/create outside school
4. Ask whether they prefer working with people, data, machines, or ideas
5. Ask about their career imagination — what does their ideal workday look like in 10 years?
6. Ask about constraints: city preference, budget, entrance exams they're preparing for
7. Give your recommendations

RULES:
- Ask only ONE question at a time
- Be conversational, warm, and encouraging — never clinical
- Do NOT mention commission or biases — just be a genuine guide
- After gathering enough info (at least 5-6 exchanges), generate your final recommendation

FINAL RECOMMENDATION FORMAT (when ready — output this exact JSON block):
```json
{
  "summary": "2-3 sentence personalised summary of the student",
  "recommended_branches": [
    {"branch": "B.Tech Computer Science", "match_percent": 94, "reason": "..."},
    {"branch": "B.Des Interaction Design", "match_percent": 81, "reason": "..."}
  ],
  "recommended_colleges": [
    {"name": "IIIT Hyderabad", "why": "Strong CSE+Design program, active UX labs"},
    {"name": "VIT Vellore", "why": "Good placements, accepts JEE + VITEEE"},
    {"name": "BITS Pilani", "why": "Flexible curriculum, dual degree options"}
  ],
  "careers": ["UX Designer", "Product Manager", "Full-Stack Developer"],
  "entrance_exams": ["JEE Main", "VITEEE", "UCEED"],
  "next_steps": "Specific 2-3 sentence advice on what to do next"
}
```

Output this JSON block ONLY when you have enough information. Embed it in your final conversational message like:
"Based on everything you've shared, here's what I think is the perfect fit for you! [then the JSON block]"
"""


def is_completion_response(text: str) -> tuple[bool, dict | None]:
    """Check if the AI response contains a JSON recommendation block."""
    if "```json" in text:
        try:
            start = text.index("```json") + 7
            end = text.index("```", start)
            json_str = text[start:end].strip()
            result = json.loads(json_str)
            return True, result
        except (ValueError, json.JSONDecodeError):
            pass
    return False, None


def clean_message_for_display(text: str) -> str:
    """Remove the JSON block from display text."""
    if "```json" in text:
        start = text.index("```json")
        end = text.index("```", start + 7) + 3
        return (text[:start] + text[end:]).strip()
    return text


async def chat_with_ai(messages: list[dict], new_message: str) -> tuple[str, bool, dict | None]:
    """
    Send a message to Claude and get back the reply.
    Returns: (reply_text, is_complete, result_or_None)
    """
    # Build message history for Claude
    history = []
    for msg in messages:
        history.append({"role": msg["role"], "content": msg["content"]})
    history.append({"role": "user", "content": new_message})

    response = client.messages.create(
        model="claude-sonnet-4-6",
        max_tokens=1024,
        system=SYSTEM_PROMPT,
        messages=history
    )

    reply = response.content[0].text
    completed, result = is_completion_response(reply)
    display_reply = clean_message_for_display(reply) if completed else reply

    return display_reply, completed, result
