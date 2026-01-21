# LeadGenius

LeadGenius is a sophisticated, AI-powered lead generation dashboard designed to help agencies and freelancers find local businesses that need web development services.

It automates the process of scouting Google Maps for businesses, verifying their website status utilizing advanced search logic, and drafting personalized cold outreach campaigns.

## Features

- **Smart Discovery**: Search for any service niche in a specific location (e.g., "Plumbers in Austin, TX").
- **Website Verification**: Automatically detects if a business lacks a website, has a generic placeholder site, or relies solely on social media.
- **AI-Personalized Outreach**: Generates unique, context-aware email and SMS drafts for each prospect.
- **Campaign Management**: Review, edit, and track the status of your outreach messages directly from the dashboard.
- **Location Context**: Uses browser geolocation to center searches relevant to your area.

## Tech Stack

- **Frontend**: React 19, TypeScript, Vite
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Intelligence**: Google Gen AI SDK

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Navigate to the project directory.
2. Install dependencies:
   ```bash
   npm install
   ```

### Configuration

1. Create a `.env.local` file in the root directory.
2. Add your API key:
   ```env
   API_KEY=your_api_key_here
   ```

### Running Locally

Start the development server:

```bash
npm run dev
```

Open your browser to `http://localhost:3000` (or the port shown in your terminal).

## License

Private
