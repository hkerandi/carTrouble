import std/asynchttpserver, asyncdispatch, os, uri, strutils, json

proc requestHandler(req:Request) {.async, gcsafe.} =
  let path = req.url.path
  echo "Browser asked for : ", path 
  let lightsText = readFile("lights.json") 


  if path == "/api/lights":
    let jsonResponse = lightsText
    await req.respond(Http200, jsonResponse, newHttpHeaders([("Content-Type", "application/json")]))

  elif path == "/api/code":
    var typed = ""
    for key, value in decodeQuery(req.url.query):
      if key == "c":
        typed = value
    echo "Code asked for: ", typed

    let codeText = readFile("codes.txt")
    var answer = %*{"found": false, "message": "I don't know this one"}
    for line in codeText.splitLines():
      if line.len == 0 or line.startsWith("#"):
        continue
      let parts = line.split('|')
      if parts[0] == typed.toUpperAscii():
        answer = %*{"found": true, "code": parts[0], "meaning": parts[1],
                    "urgency": parts[2], "whatToDo": parts[3]}
        break
    await req.respond(Http200, $answer, newHttpHeaders([("Content-Type", "application/json")]))
    
    else:
    let file =  if path == "/": "public/index.html" else: "public" & path
    if ".." notin path and fileExists(file):
      await req.respond(Http200, readFile(file))
    else:
      await req.respond(Http404, "Not Found")


proc main() {.async.} =
  let server = newAsyncHttpServer()
  echo "Server running on http://localhost:8080"
  await server.serve(Port(8080), requestHandler, "127.0.0.1")
  

when isMainModule:
  waitFor main()