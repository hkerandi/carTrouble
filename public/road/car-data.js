// Made by make_receipts.py from lights.json and codes.txt. Don't edit by hand.
window.CAR = {
 "lights": [
  {
   "id": "oil_pressure",
   "name": "Oil Pressure",
   "urgency": "Immediately",
   "iconPath": "assets/icons/oil.png",
   "meaning": "Your engine isn't getting enough oil pressure. Driving like this can damage the engine within minutes.",
   "whatToDo": "Pull over safely and turn off the engine. After a few minutes, on level ground, check the oil level and top up if it's low. If the light stays on, or the oil level was fine, don't drive: call for a tow.",
   "baddieTip": ""
  },
  {
   "id": "engine_temp",
   "name": "Engine Temperature",
   "urgency": "Immediately",
   "iconPath": "assets/icons/temperature.png",
   "meaning": "Your engine is overheating.",
   "whatToDo": "Pull over safely and turn off the engine. Never open the coolant or radiator cap while the engine is hot: the coolant can burn you. Once it has cooled down, check the coolant level. If it overheats again, don't drive: get it to a mechanic.",
   "baddieTip": ""
  },
  {
   "id": "battery",
   "name": "Battery / Charging",
   "urgency": "Immediately",
   "iconPath": "assets/icons/battery.png",
   "meaning": "Your car isn't charging the battery, often because of the alternator or its belt. The car is running on battery power alone and may stop soon.",
   "whatToDo": "Turn off anything you don't need (AC, radio, heated seats) and drive straight to a safe place or a mechanic. Try not to switch the engine off until you get there, because it may not restart.",
   "baddieTip": ""
  },
  {
   "id": "brake_fluid",
   "name": "Brake System",
   "urgency": "Immediately",
   "iconPath": "assets/icons/brake_fluid.png",
   "meaning": "Either your parking brake is on, or there's a problem with the brake system, such as low brake fluid.",
   "whatToDo": "First make sure the parking brake is fully released. If the light stays on, stop somewhere safe. If the brake pedal feels soft or sinks, don't drive: call for a tow. Low brake fluid can mean a leak, so have a mechanic check it rather than just topping up.",
   "baddieTip": ""
  },
  {
   "id": "check_engine",
   "name": "Check Engine",
   "urgency": "Soon",
   "iconPath": "assets/icons/check_engine.png",
   "meaning": "The car has detected a problem with the engine or emissions system. If the light is flashing, the engine is misfiring, which is serious.",
   "whatToDo": "If it's steady: check your fuel cap is tight (a loose cap is a common cause) and get the car checked soon. If it's flashing: slow down, avoid hard acceleration and get it checked right away, because a misfire can damage the engine and exhaust.",
   "baddieTip": ""
  },
  {
   "id": "airbag",
   "name": "Airbag",
   "urgency": "Soon",
   "iconPath": "assets/icons/airbag.png",
   "meaning": "There's a fault in the airbag system. Your airbags may not deploy in a crash.",
   "whatToDo": "The car is still drivable, but get the airbag system checked by a mechanic as soon as you can.",
   "baddieTip": ""
  },
  {
   "id": "abs",
   "name": "ABS",
   "urgency": "Soon",
   "iconPath": "assets/icons/abs.png",
   "meaning": "Your anti-lock braking system is off. Your normal brakes still work, but the wheels can lock under hard braking.",
   "whatToDo": "Drive carefully, leave extra stopping distance and get it checked soon. If the ABS light comes on together with the red brake light, stop safely and call for help.",
   "baddieTip": ""
  },
  {
   "id": "brake_pad",
   "name": "Brake Pad Wear",
   "urgency": "Soon",
   "iconPath": "assets/icons/brake_pad.png",
   "meaning": "Your brake pads are worn and need replacing soon.",
   "whatToDo": "Book a brake check soon. If you hear grinding when you brake, go right away: the pads may be worn through.",
   "baddieTip": ""
  },
  {
   "id": "tyre_pressure",
   "name": "Tyre Pressure",
   "urgency": "Soon",
   "iconPath": "assets/icons/tyre_pressure.png",
   "meaning": "One or more of your tyres is low on air. It often comes on when the weather gets cold.",
   "whatToDo": "Check all four tyres and add air at a gas station. The right pressure is on the sticker inside the driver's door, not the number on the tyre. If a tyre looks flat or keeps losing air, stop and change it or call for help.",
   "baddieTip": ""
  },
  {
   "id": "tire_wear",
   "name": "Tyre Wear",
   "urgency": "Soon",
   "iconPath": "assets/icons/tire_wear.png",
   "meaning": "Your tyres are worn and may need replacing soon.",
   "whatToDo": "Check the tread depth. Try the penny test: put a penny head-first into the tread, and if you can see all of Lincoln's head, it's time for new tyres.",
   "baddieTip": ""
  },
  {
   "id": "traction_control",
   "name": "Traction Control",
   "urgency": "Soon",
   "iconPath": "assets/icons/traction_control.png",
   "meaning": "If it's flashing, the system is working to stop your wheels from slipping (normal on wet or icy roads). If it stays on, the system is switched off or has a fault.",
   "whatToDo": "If it's flashing: ease off the accelerator and drive gently. If it stays on: check you haven't switched it off with its button, drive carefully in wet or icy weather and get it checked soon.",
   "baddieTip": ""
  },
  {
   "id": "power_steering",
   "name": "Power Steering",
   "urgency": "Soon",
   "iconPath": "assets/icons/power_steering.png",
   "meaning": "There's a problem with the power steering. You can still steer, but it may feel much heavier.",
   "whatToDo": "Drive carefully and slowly to a mechanic. If the steering becomes very hard to turn, stop somewhere safe and call for help.",
   "baddieTip": ""
  },
  {
   "id": "glow_plug",
   "name": "Glow Plug (diesel)",
   "urgency": "Soon",
   "iconPath": "assets/icons/glow_plug.png",
   "meaning": "Diesel cars only. When you start the car, this light is normal: the engine is warming up. If it flashes or stays on while driving, there's a fault.",
   "whatToDo": "When starting, wait for the light to go out, then start the engine. If it flashes or stays on while you drive, get it checked soon.",
   "baddieTip": ""
  },
  {
   "id": "low_fuel",
   "name": "Low Fuel",
   "urgency": "Soon",
   "iconPath": "assets/icons/low_fuel.png",
   "meaning": "You're running low on fuel.",
   "whatToDo": "Fill up at the next gas station.",
   "baddieTip": ""
  }
 ],
 "codes": {
  "P0011": {
   "meaning": "Camshaft timing is more advanced than the engine wants (bank 1)",
   "urgency": "Soon",
   "whatToDo": "Often low or old oil, or a timing part. Check the oil level and get it checked soon."
  },
  "P0016": {
   "meaning": "Crankshaft and camshaft sensors don't agree (bank 1)",
   "urgency": "Soon",
   "whatToDo": "Can point to a stretched timing chain or belt. Get it checked soon: timing problems can damage the engine."
  },
  "P0101": {
   "meaning": "Mass air flow sensor reading is out of range",
   "urgency": "Soon",
   "whatToDo": "A dirty sensor or an air leak is common. The car may run rough or use more fuel. Get it checked soon."
  },
  "P0113": {
   "meaning": "Intake air temperature sensor reading is too high",
   "urgency": "Soon",
   "whatToDo": "Usually a sensor or wiring fault. Get it checked when you can."
  },
  "P0128": {
   "meaning": "Engine isn't warming up enough (often the thermostat)",
   "urgency": "Soon",
   "whatToDo": "Usually a thermostat stuck open. Heat and fuel economy suffer. Get it fixed soon."
  },
  "P0133": {
   "meaning": "Oxygen sensor is responding slowly (bank 1 sensor 1)",
   "urgency": "Soon",
   "whatToDo": "An ageing oxygen sensor. Fuel economy can drop. Get it checked soon."
  },
  "P0135": {
   "meaning": "Oxygen sensor heater fault (bank 1 sensor 1)",
   "urgency": "Soon",
   "whatToDo": "Usually the sensor needs replacing. Not urgent for safety, but get it fixed soon."
  },
  "P0141": {
   "meaning": "Oxygen sensor heater fault (bank 1 sensor 2)",
   "urgency": "Soon",
   "whatToDo": "Usually the sensor after the catalytic converter needs replacing. Get it fixed soon."
  },
  "P0171": {
   "meaning": "Engine is running too lean: too much air or too little fuel (bank 1)",
   "urgency": "Soon",
   "whatToDo": "Often a vacuum leak, dirty air flow sensor or weak fuel pump. Get it checked soon."
  },
  "P0172": {
   "meaning": "Engine is running too rich: too much fuel (bank 1)",
   "urgency": "Soon",
   "whatToDo": "Can be a leaking injector or a sensor fault. Get it checked soon to protect the catalytic converter."
  },
  "P0174": {
   "meaning": "Engine is running too lean: too much air or too little fuel (bank 2)",
   "urgency": "Soon",
   "whatToDo": "Often a vacuum leak or fuel supply problem. Get it checked soon."
  },
  "P0300": {
   "meaning": "Random or multiple cylinder misfires detected",
   "urgency": "Soon",
   "whatToDo": "The engine is misfiring. If the check engine light is flashing, slow down and get it checked right away. Common causes are spark plugs and ignition coils."
  },
  "P0301": {
   "meaning": "Cylinder 1 misfire detected",
   "urgency": "Soon",
   "whatToDo": "Often a spark plug, ignition coil or injector on cylinder 1. If the light is flashing, get it checked right away."
  },
  "P0302": {
   "meaning": "Cylinder 2 misfire detected",
   "urgency": "Soon",
   "whatToDo": "Often a spark plug, ignition coil or injector on cylinder 2. If the light is flashing, get it checked right away."
  },
  "P0303": {
   "meaning": "Cylinder 3 misfire detected",
   "urgency": "Soon",
   "whatToDo": "Often a spark plug, ignition coil or injector on cylinder 3. If the light is flashing, get it checked right away."
  },
  "P0304": {
   "meaning": "Cylinder 4 misfire detected",
   "urgency": "Soon",
   "whatToDo": "Often a spark plug, ignition coil or injector on cylinder 4. If the light is flashing, get it checked right away."
  },
  "P0325": {
   "meaning": "Knock sensor circuit fault (bank 1)",
   "urgency": "Soon",
   "whatToDo": "Usually the sensor or its wiring. The engine may lose some power. Get it checked soon."
  },
  "P0335": {
   "meaning": "Crankshaft position sensor circuit fault",
   "urgency": "Soon",
   "whatToDo": "The car may stall or not start. Get it checked soon and avoid long trips until it's fixed."
  },
  "P0340": {
   "meaning": "Camshaft position sensor circuit fault (bank 1)",
   "urgency": "Soon",
   "whatToDo": "The car may run rough or be hard to start. Get it checked soon."
  },
  "P0401": {
   "meaning": "Exhaust gas recirculation (EGR) flow is too low",
   "urgency": "Soon",
   "whatToDo": "Often a clogged EGR valve or passage. Get it checked soon."
  },
  "P0420": {
   "meaning": "Catalytic converter isn't working efficiently (bank 1)",
   "urgency": "Soon",
   "whatToDo": "The catalytic converter may be wearing out, or an oxygen sensor is faulty. Get it checked: you may fail an emissions test."
  },
  "P0430": {
   "meaning": "Catalytic converter isn't working efficiently (bank 2)",
   "urgency": "Soon",
   "whatToDo": "The catalytic converter may be wearing out, or an oxygen sensor is faulty. Get it checked."
  },
  "P0440": {
   "meaning": "Fuel vapour (EVAP) system fault",
   "urgency": "JustSoYouKnow",
   "whatToDo": "An emissions fault, not a safety one. Check your fuel cap is tight, then get it checked when convenient."
  },
  "P0442": {
   "meaning": "Small leak in the fuel vapour (EVAP) system",
   "urgency": "JustSoYouKnow",
   "whatToDo": "Often a loose or worn fuel cap. Tighten it until it clicks. If the code comes back, get it checked."
  },
  "P0455": {
   "meaning": "Large leak in the fuel vapour (EVAP) system",
   "urgency": "JustSoYouKnow",
   "whatToDo": "Very often the fuel cap is missing or loose. Check it first, then get it checked if the code returns."
  },
  "P0456": {
   "meaning": "Very small leak in the fuel vapour (EVAP) system",
   "urgency": "JustSoYouKnow",
   "whatToDo": "Often the fuel cap seal. Tighten or replace the cap. Not urgent."
  },
  "P0500": {
   "meaning": "Vehicle speed sensor fault",
   "urgency": "Soon",
   "whatToDo": "Your speedometer, ABS or gear changes may act strangely. Get it checked soon."
  },
  "P0505": {
   "meaning": "Idle control system fault",
   "urgency": "Soon",
   "whatToDo": "The engine may idle too high, too low or stall. Get it checked soon."
  },
  "P0562": {
   "meaning": "System voltage is low",
   "urgency": "Soon",
   "whatToDo": "Your battery or charging system may be failing. Get the battery and alternator tested soon."
  },
  "P0606": {
   "meaning": "Engine computer (control module) processor fault",
   "urgency": "Soon",
   "whatToDo": "An internal fault in the engine computer. Get it checked by a mechanic soon."
  },
  "P0700": {
   "meaning": "Transmission control system fault",
   "urgency": "Soon",
   "whatToDo": "The transmission computer found a problem. Gear changes may feel off. Get it checked soon."
  },
  "P0715": {
   "meaning": "Transmission input speed sensor fault",
   "urgency": "Soon",
   "whatToDo": "Gear changes may be harsh or wrong. Get it checked soon."
  },
  "P0740": {
   "meaning": "Torque converter clutch circuit fault",
   "urgency": "Soon",
   "whatToDo": "An automatic transmission fault. Fuel economy and shifting can suffer. Get it checked soon."
  }
 }
};
