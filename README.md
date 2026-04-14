# SmartBite AI — Hackathon MVP

SmartBite AI is a real-time food decision assistant that helps users make healthier eating choices instantly through an interactive, mobile-first web experience.

## 🚀 Features

- **Live Camera Scanner**: Real-time camera feed with a premium scanning overlay and simulated AI analysis.
- **Manual Selection**: fallback grid for manual food selection.
- **Smart Evaluation**: Instant analysis of food items (e.g., Burger, Pizza, Salad) with health risk assessment.
- **Healthy Alternatives**: Suggests smarter food choices with clear nutritional benefits.
- **Eating Insights**: Tracks decision patterns (Healthy vs. Unhealthy) and provides behavioral feedback.
- **Premium UI**: Clean, modern design with glassmorphism, smooth transitions, and high-fidelity food photography.

## 🛠️ Tech Stack

- **Framework**: Next.js 15+ (App Router)
- **Styling**: Tailwind CSS 4+
- **Icons**: Lucide React
- **Persistence**: Browser `localStorage`
- **Deployment Ready**: Optimized for Google Cloud

---

## 💻 Getting Started

### Prerequisites

- Node.js 20+
- npm

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/AdityaP116/SmartBite-AI.git
   cd SmartBite-AI
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## ☁️ Deployment to Google Cloud (Cloud Run)

This project is optimized for deployment on **Google Cloud Run** using Docker.

### 1. Prerequisites
- [Google Cloud SDK](https://cloud.google.com/sdk/docs/install) installed and initialized.
- A Google Cloud Project with the **Cloud Run** and **Artifact Registry** APIs enabled.

### 2. Deployment Steps

#### Step 1: Create a Dockerfile
(One is provided in the root of this project).

#### Step 2: Build and Push to Artifact Registry
Replace `[PROJECT_ID]` with your Google Cloud Project ID and `[REGION]` with your preferred region (e.g., `us-central1`).

```bash
# Build the image
docker build -t gcr.io/[PROJECT_ID]/smartbite-ai .

# Push to Google Container Registry
docker push gcr.io/[PROJECT_ID]/smartbite-ai
```

#### Step 3: Deploy to Cloud Run
```bash
gcloud run deploy smartbite-ai \
  --image gcr.io/[PROJECT_ID]/smartbite-ai \
  --platform managed \
  --region [REGION] \
  --allow-unauthenticated
)
```

### 3. CI/CD with GitHub Actions
You can also automate deployment using GitHub Actions. Simply add the `Cloud Run Deploy` action to your workflow to deploy on every push to `main`.

---

## 📄 License

This project is licensed under the MIT License.

## 🤝 Contributing
Contributions are welcome! Feel free to open an issue or submit a pull request.
