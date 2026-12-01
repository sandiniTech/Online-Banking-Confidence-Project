# Online Banking Confidence Project

## A Behavior-Based Intelligent System for Predicting User Confidence in Online Banking

### Project Overview

The Online Banking Confidence Project is a web-based research system designed to investigate and predict users' confidence levels while performing online banking tasks. The system collects behavioural interaction data during simulated banking activities and uses machine learning to classify users' confidence into three categories: **Low, Medium, and High**.

Rather than relying only on users' self-reported confidence, the system analyses interaction patterns such as task completion time, errors, hesitation, mouse movements, scrolling, and form corrections to identify behavioural patterns associated with different confidence levels.

The project combines web application development, behavioural analytics, machine learning, database management, and explainable AI within an interactive simulated banking environment.

---

## Problem Statement

Users may experience different levels of confidence when interacting with online banking systems. However, confidence-related difficulties may not always be directly visible through conventional user feedback.

This project explores whether behavioural interaction data collected while users perform banking tasks can be used to identify patterns associated with their confidence levels and provide supportive insights regarding their interaction experiences.

---

## Project Objectives

- Develop a simulated online banking environment with realistic banking task scenarios.
- Collect behavioural interaction data while users perform banking tasks.
- Implement a Training Mode for collecting user behaviour and self-reported confidence labels.
- Develop a machine learning model to predict user confidence levels from behavioural features.
- Implement a Prediction Mode that predicts confidence without requiring participants to self-rate.
- Provide explanations and recommendations based on behavioural analysis and prediction results.
- Develop a researcher interface for monitoring collected data, analysing performance, and exporting research data.

---

## System Features

### 1. Training Mode – Data Collection

Participants perform simulated banking tasks while the system records behavioural interaction metrics.

After completing each task, participants provide a confidence rating:

- Low
- Medium
- High

These self-reported confidence ratings are used as target labels for supervised machine learning model training.

### 2. Prediction Mode – Intelligent Confidence Prediction

Participants perform banking tasks without providing a confidence rating.

The system analyses collected behavioural features and uses the trained machine learning model to predict the participant's confidence level:

- Low Confidence
- Medium Confidence
- High Confidence

Prediction results include confidence-class probabilities and supportive explanations.

### 3. Behavioural Tracking

The system captures behavioural features associated with participants' interactions during task completion, including:

- Task completion time
- Error count
- Hesitation time
- Help-click count
- Misclick count
- Form correction count
- Scroll count
- Mouse movement distance
- Mouse direction changes
- Mouse jitter score

These features are used as inputs to the machine learning prediction system.

### 4. Researcher Interface

The researcher interface provides tools for managing and analysing research-related information, including:

- Research dashboard
- Data collection and session management
- Prediction functionality
- Research analytics
- Confidence distribution analysis
- Task performance summaries
- Behavioural metric analysis
- Dataset export in CSV format

### 5. Analytics and Data Export

The Analytics interface provides summaries of collected data, confidence distributions, task-level performance, and behavioural statistics.

The researcher can also export the data currently stored in the system as a CSV file for further analysis.

### 6. Explainable AI (XAI)

The system incorporates explainability-related functionality to make model predictions more understandable by providing explanations based on behavioural information and prediction results.

### 7. Banking Task Simulation

The application provides six simulated banking task scenarios:

| Task | Description |
|---|---|
| Login | Authenticate within the simulated banking environment |
| Balance Inquiry | Check the account balance |
| Beneficiary Management | Add or manage a beneficiary |
| Fund Transfer | Perform a simulated money transfer |
| OTP Verification | Complete a simulated verification process |
| Bill Payment | Complete a simulated bill payment |

---

## System Workflow

1. A participant starts a session in Training Mode or Prediction Mode.
2. The participant performs one of the simulated banking tasks.
3. The frontend captures behavioural interaction metrics.
4. Behavioural data is sent to the backend API.
5. The backend validates and stores the task information in the MySQL database.
6. In Training Mode, the participant provides a confidence rating after the task.
7. In Prediction Mode, behavioural features are processed by the trained machine learning model.
8. The system produces a predicted confidence category and associated results.
9. Explanations and supportive recommendations are presented where applicable.
10. Researchers can review collected data and analytics through the researcher interface and export the dataset.

---

## Machine Learning Approach

This project applies supervised machine learning classification to predict users' confidence levels from behavioural interaction data.

### Target Variable

The target variable is:

`confidence_label`

The target consists of three classes:

- Low
- Medium
- High

### Input Features

The model uses behavioural features collected during banking task interactions, including task information and behavioural metrics such as task completion time, errors, hesitation, help clicks, form corrections, scrolling, and mouse interaction patterns.

The self-reported confidence label is used as the training target and is not used as an input feature during prediction.

### Models Evaluated

- Decision Tree Classifier
- Random Forest Classifier

### Model Selection

The Random Forest model was selected as the final model based on its performance on the project's evaluation dataset.

| Model | Accuracy |
|---|---:|
| Decision Tree | 72.55% |
| Random Forest | 85.29% |

**Selected Model: Random Forest**

The Random Forest model achieved an accuracy of **85.29%** and a macro F1-score of **0.85** on the evaluated dataset.

The evaluation results represent performance on the collected research dataset and should not be interpreted as guaranteed performance for all online banking users.

---

## Technology Stack

### Frontend

- React
- TypeScript
- Vite
- Tailwind CSS

### Backend

- Python
- FastAPI
- SQLAlchemy

### Database

- MySQL

### Machine Learning & Data Processing

- Scikit-learn
- Pandas
- NumPy
- Joblib

### Explainable AI

- SHAP

### Development Tools

- Visual Studio Code
- Git
- GitHub
- Postman
- Google Colab

---

## System Architecture

The system follows a frontend–backend architecture.

**Frontend:** Provides the banking task interfaces, behavioural tracking, participant interaction, prediction results, and researcher analytics.

**Backend API:** Handles session management, behavioural data validation, database operations, prediction requests, explanations, and research data retrieval.

**Database:** Stores participant information, researcher information, sessions, banking tasks, task behavioural records, and prediction results.

**Machine Learning Component:** Loads the trained model and processes behavioural features to predict confidence levels.

**Researcher Interface:** Supports research monitoring, analytics, and dataset export.

---

## Project Structure

```text
Online Banking Confidence Project/
│
├── backend/
│   ├── app/
│   │   ├── api/
│   │   ├── core/
│   │   ├── database/
│   │   ├── ml/
│   │   ├── models/
│   │   ├── schemas/
│   │   └── services/
│   │
│   ├── test_recommendations.py
│   └── requirements.txt
│
├── frontend/
│   └── src/
│       ├── features/
│       ├── layouts/
│       ├── hooks/
│       ├── services/
│       ├── styles/
│       └── types/
│
├── database/
│   └── SQL scripts
│
├── docs/
│
├── export_dataset.py
├── .env.example
└── README.md
```

---

## Installation and Setup

### Prerequisites

- Python
- Node.js and npm
- MySQL Server
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/sandiniTech/Online-Banking-Confidence-Project.git
```

Navigate to the project directory:

```bash
cd Online-Banking-Confidence-Project
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Create a Python virtual environment:

```bash
python -m venv .venv
```

Activate the virtual environment on Windows:

```powershell
.venv\Scripts\Activate.ps1
```

Install the dependencies:

```bash
pip install -r requirements.txt
```

Configure the environment variables using the provided `.env.example` file. Create your own `.env` file and configure the database connection and required application settings.

Start the FastAPI server using the project's configured startup command.

### 3. Database Setup

- Start your MySQL server.
- Create the project database.
- Configure the database credentials in your backend environment variables.
- Ensure the required database tables and banking task records are available.

### 4. Frontend Setup

Navigate to the frontend directory:

```bash
cd frontend
```

Install the dependencies:

```bash
npm install
```

Start the frontend development server:

```bash
npm run dev
```

---

## Limitations

- The system operates within a simulated banking environment rather than a live banking platform.
- Confidence is inferred from behavioural interaction patterns and is not directly measured.
- Model performance depends on the quality, distribution, and size of the collected dataset.
- Behavioural patterns may differ among users, devices, and interfaces.
- The evaluation dataset does not establish generalizability to all online banking users.
- Further testing with larger and more diverse datasets is required.

---

## Future Improvements

- Expand the participant dataset.
- Evaluate the model using larger and more diverse user populations.
- Improve prediction performance for difficult confidence categories.
- Conduct additional usability and system evaluation studies.
- Explore additional behavioural features.
- Investigate integration possibilities with real-world banking interfaces under appropriate privacy and security requirements.
- Further evaluate whether behavioural recommendations can effectively support users' digital banking confidence.

---

## Research Context

This project was developed as a Final Year Project to investigate the application of behavioural interaction analytics and machine learning in understanding user confidence during online banking activities.

The system explores the potential of behavioural data as an additional source of insight into user interaction experiences.

---

## Author

**Sandini Chamathsara Kodithuwakku**

Final Year Project – Online Banking Confidence Project
