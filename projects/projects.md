project 1: chaser 
As part of a group project, we developed an Object Chasing Machine, a robotic system designed to autonomously detect and follow a moving object using computer vision and sensor-based tracking techniques. The project combined Raspberry Pi for image processing and Arduino for motor control, enabling real-time tracking and movement.

Our team implemented OpenCV with Raspberry Pi's Camera Module to process live video feeds and detect objects based on color and shape recognition. The Raspberry Pi analyzed the object's position and communicated movement commands to the Arduino via serial communication (UART). The Arduino then controlled the motors through an L298N Motor Driver, allowing the robot to move in the correct direction.

To enhance functionality, we integrated an ultrasonic sensor for obstacle detection and avoidance, ensuring smooth navigation. This project introduced us to robotics, embedded systems, and real-time image processing, strengthening our skills in Python, C++, OpenCV, and microcontroller programming.

Through this collaborative effort, I gained valuable experience in teamwork, problem-solving, and hardware-software integration, making it a significant learning experience in the field of embedded systems and automation



project 2 : vittasutra
The problem VittaSutra solves
VittaSutra: Solving Government Transparency Issues
Problems Addressed
Lack of Financial Transparency: Traditional government spending systems operate in silos with limited public visibility into fund allocation and utilization.

Corruption Vulnerabilities: Opaque financial systems create opportunities for misappropriation and diversion of public funds.

Limited Accountability: Without transparent tracking, officials can avoid responsibility for project failures or delays.

Trust Deficit: Citizens remain skeptical about government claims regarding development initiatives when they cannot verify expenditures.

Our Solution
VittaSutra leverages blockchain technology to create an immutable ledger of all government expenditures. The platform:

Records every transaction on Ethereum blockchain, making records tamper-proof
Provides bilingual (Hindi/English) interfaces for broad accessibility
Allows citizens to track project progress, budgets, and actual spending
Enables officials to securely document expenditures with cryptographic verification
Includes mechanisms for citizens to report discrepancies or file complaints
Automatically tracks fund utilization rates and flags unusual patterns
By making financial data public and immutable, VittaSutra significantly reduces corruption opportunities while building citizen trust through verified transparency.


project 3:optimal power flow 
Our project focuses on solving the Optimal Power Flow (OPF) problem using Graph Neural Networks (GNNs) in an unsupervised manner. The model learns to minimize generation cost and voltage deviations while respecting grid constraints, achieving near real-time, scalable, and cost-effective solutions compared to traditional optimization methods

project 4 : next os 
NextOS is a powerful yet simple graphical tool that empowers you to craft your perfect Arch Linux operating system. Through an intuitive step-by-step wizard, you can visually select your preferred desktop environment, essential applications, and custom settings without ever touching a command line. NextOS then packages your unique configuration into a personalized, bootable ISO, giving you a bespoke Arch Linux experience that’s ready to install right from the start. It’s all the power and flexibility of Arch, with none of the complexity.


project 5: prism ai 
**PRISM.ai – Product Route Intelligence and Supply Mapping** is an AI-powered supply chain intelligence platform designed to help businesses identify, predict, and respond to supply chain disruptions before they cause significant impact. The platform combines a real-time digital twin of the supply chain with autonomous AI agents, allowing users to visualize suppliers, factories, warehouses, distributors, retailers, and their transportation routes in an interactive environment.

Built using **Google Gemini 2.5 Flash and Google Agentic Development Kit (ADK)**, PRISM.ai uses a multi-agent architecture where specialized AI agents handle intelligence gathering, forecasting, disruption scenarios, impact assessment, strategy planning, route optimization, and execution tracking. Autonomous agents continuously monitor global news and weather conditions, correlate emerging threats with specific supply-chain nodes, and generate relevant alerts and risk assessments.

The platform also features a **chaos and simulation engine** that allows users to model events such as port closures, supplier failures, natural disasters, price spikes, and transportation disruptions. Users can observe cascading failures across the supply-chain network and evaluate AI-generated mitigation strategies before implementing them in the real world.

PRISM.ai further provides a centralized **News Room and analytics dashboard** for monitoring geopolitical threats, weather events, live supply-chain news, risk scores, notifications, and historical activity. Its persistent memory and trend-analysis capabilities allow the system to compare current risks with historical disruptions and identify recurring vulnerabilities over time.

The application is built with **Next.js, TypeScript, Google ADK, Gemini, Supabase, React Flow, Leaflet, Recharts, D3.js, CopilotKit, Mem0, and Docker**, and is deployed using **Google Cloud Run** for scalable production infrastructure.



project 6: virtual geofencing system 
**Conservation Geofencing System** is a real-time wildlife monitoring and protection platform designed to create **virtual fences** around protected or sensitive areas and monitor animal movement using GPS telemetry. Instead of relying on physical barriers, the system creates configurable geofenced zones on an interactive map and continuously tracks animals to determine whether they are safely inside the designated area or approaching/crossing its boundary.

When an animal moves toward or beyond a virtual fence, the system can detect the boundary transition in real time and generate an appropriate response. The project explores the use of **stimulus-based mechanisms**, such as audio or haptic feedback, to discourage animals from approaching restricted boundaries and guide them back toward safe zones. The backend is designed to communicate with future ESP32, GPS, and LoRa-enabled collars, allowing these stimuli to be triggered automatically based on the animal's location.

The platform also includes a live operations dashboard for creating geofences, viewing animal locations, monitoring telemetry, simulating movement routes, and observing boundary events in real time. This provides a foundation for a **non-physical, technology-driven approach to wildlife conservation and human-wildlife conflict mitigation**.


