"""
Refresh the copy of your lights and codes that the receipt page uses when the server isn't running.
Run it from the carTrouble folder whenever you change lights.json or codes.txt:

    python3 make_receipts.py
"""
import json
import pathlib

lights = json.loads(pathlib.Path("lights.json").read_text(encoding="utf-8"))
if isinstance(lights, dict):
    lights = next(iter(lights.values()))

codes = {}
for line in pathlib.Path("codes.txt").read_text(encoding="utf-8").splitlines():
    if not line.strip() or line.startswith(("#", "code|")):
        continue
    code, meaning, urgency, what = [part.strip() for part in line.split("|", 3)]
    codes[code.upper()] = {"meaning": meaning, "urgency": urgency, "whatToDo": what}

out = pathlib.Path("public/road/car-data.js")
out.write_text("// Made by make_receipts.py from lights.json and codes.txt. Don't edit by hand.\nwindow.CAR = "
               + json.dumps({"lights": lights, "codes": codes}, ensure_ascii=False, indent=1) + ";\n", encoding="utf-8")
print(f"{len(lights)} lights and {len(codes)} codes written to {out}")
missing = [light["name"] for light in lights if not light.get("baddieTip")]
if missing:
    print(f"Still waiting for a baddieTip: {', '.join(missing)}")
