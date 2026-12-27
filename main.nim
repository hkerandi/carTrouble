import std/[tables, json, os, strutils, times, algorithm, random]
import raylib

type
  Urgency = enum
    Immediately, Soon, JustSoYouKnow

  Light = object
    id: string
    name: string
    urgency: Urgency
    iconPath: string
    meaning: string
    whatToDo: string
    baddieTip: string

  Screen = enum
    Home, Guide, Result, Receipts

const
  W = 400'i32                 
  H = 850'i32                 
  TitleFontPath = "assets/fonts/title.ttf"  
  BodyFontPath = "assets/fonts/body.ttf"     
  CardSpacing = 2.5'f32       
  Accent = Color(r: 1, g: 121, b: 111, a: 255)   

const urgencyColour: array[Urgency, Color] = [
  Immediately: Red,
  Soon: Color(r: 255, g: 176, b: 0, a: 255),
  JustSoYouKnow: Blue
]

const urgencyLabel: array[Urgency, string] = [
  Immediately: "STOP SAFELY NOW",
  Soon: "GET IT CHECKED SOON",
  JustSoYouKnow: "JUST SO YOU KNOW"
]

# ---------- load the lights ----------
var lights: seq[Light] = @[]
var lightById = initTable[string, Light]()

for item in parseJson(readFile("lights.json")):
  let urgencyText = item["urgency"].getStr()
  let urgency = case urgencyText.toLowerAscii()
    of "immediately": Immediately
    of "soon": Soon
    of "justsoyouknow": JustSoYouKnow
    else: raise newException(ValueError, "Invalid urgency: " & urgencyText)

  let light = Light(
    id: item["id"].getStr(),
    name: item["name"].getStr(),
    urgency: urgency,
    iconPath: item["iconPath"].getStr(),
    meaning: item["meaning"].getStr(),
    whatToDo: item["whatToDo"].getStr(),
    baddieTip: item{"baddieTip"}.getStr()
  )
  lights.add(light)
  lightById[light.id] = light

echo "Total lights: ", lights.len
