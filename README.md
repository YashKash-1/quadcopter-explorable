# quadcopter-explorable
How Does a Drone Flying Mechanism Work?

Live Demo: https://yashkash-1.github.io/quadcopter-explorable/

What This Explorable Is

I've been interested in drones since childhood. I've always been curious about how these small machines can fly, maintain balance and move in different directions using just a few motors and propellers.

One of my goals is to build and program my own quadcopter someday. But before jumping into building one, I wanted to understand what's actually happening behind the scenes—the physics, electronics and programming that make a drone fly.

That's why I created this interactive explorable. Instead of just explaining everything through paragraphs and diagrams, I wanted people to experience the concepts themselves.

The project uses four interactive ice-cream boxes. Just hover over each box to open it and explore a different part of drone technology. You can adjust values, interact with motors, experiment with electronics and even challenge the flight controller with simulated wind.

My aim was to make learning about drone mechanics more visual, interactive and fun, especially for someone who is curious about how things work but doesn't necessarily have a technical background.

What You Can Play With (4 Interactive Labs)

1. Hover & Weight

File: "section1.js"

Ever wondered what actually keeps a drone in the air?

Here, you can adjust the throttle and drone mass using sliders and see how upward thrust competes with the drone's weight. The live Thrust-to-Weight Ratio (TWR) helps you understand why a drone can hover, climb or struggle to stay airborne.

2. Spinning Props & RPM²

File: "section2.js"

A quadcopter has four motors, but they don't all spin in the same direction.

Click the four motors (FL, FR, RL, RR) to understand why two propellers rotate clockwise (CW) and the other two counterclockwise (CCW). You can also adjust RPM and see how changing motor speed affects thrust, including why thrust increases with the square of RPM.

3. Battery C-Rating & PCB Resistor Safety

File: "section3.js"

This lab explores the electronics that power and protect a drone's flight controller.

Experiment with different battery voltages (3S–6S) and resistor values (R1 and R2) in a voltage divider. See how the output voltage changes, whether it stays within the safe 3.3V ADC input range, and how much current flows through the divider.

It's a simple way to understand why choosing the right resistor values matters when designing electronics.

4. PID Flight Controller & Wind Challenge

File: "section4.js"

How does a drone maintain its altitude when wind pushes it around?

In this lab, you can trigger simulated wind gusts and experiment with the three PID parameters: Kp, Ki and Kd. Watch the live altitude graph to see how different tuning values affect the drone's stability and how the controller responds to disturbances.

This gives you an interactive introduction to the control systems behind drone flight.

Built With

- HTML5 ("index.html") – Project structure.
- CSS3 ("style.css") – Custom pastel ice-cream theme, styling and collapsible cards.
- Vanilla JavaScript – All four interactive simulations.
- HTML5 Canvas – Rendering the interactive visuals.

No external libraries or image assets were used. Everything was built using basic web technologies.

Images-->

<h2>1st</h2>
<img width="1870" height="971" alt="image" src="https://github.com/user-attachments/assets/cf379068-477d-459f-a034-700646411688" />
<h2>2nd</h2>
<img width="1736" height="941" alt="image" src="https://github.com/user-attachments/assets/363bec83-ac2d-435a-a41d-538481a69d7f" />


How to Run Locally

1. Clone the repository:
   
   git clone https://github.com/YashKash-1/quadcopter-explorable.git

2. Open "index.html" in any modern browser.

3. Alternatively, open the project folder in VS Code and run it using the Live Server extension.

Credits & License

This project was created for Hack Club Explorables.

All interactive visuals, animations, CSS styling and explanations were developed as part of the project without relying on external visual assets or image libraries.

Licensed under the MIT License .
