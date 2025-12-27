# 🐰 WorstBunny - AI Generated Bad Bunny Style Reggaeton

WorstBunny is a minimalist web application that uses AI to generate Bad Bunny style reggaeton music. Click to create your own Latin hit! 🎵

## 🚀 Features

- **AI Music Generation**: Creates Bad Bunny style reggaeton music using Tone.js
- **Spanish Lyrics**: Generates authentic Spanish lyrics with reggaeton themes
- **Customizable Parameters**: 
  - BPM control (80-140)
  - Style intensity adjustment (0-100%)
- **Save Functionality**:
  - Save generated lyrics as text files
  - Save song configurations as JSON files
- **Responsive Design**: Works on desktop and mobile devices
- **English Interface**: User-friendly English language interface

## 🛠️ Technology Stack

- **Frontend**: HTML + CSS + JavaScript (No frameworks)
- **Audio Library**: Tone.js (Web Audio API wrapper)
- **Data Storage**: Local JSON files
- **Deployment**: Local HTTP server

## 📋 Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari recommended)
- Python 3.x (for local server)
- Git (for cloning the repository)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/zbbsdsb/WorstBunny.git
   cd WorstBunny
   ```

2. **Start the local server**
   ```bash
   python -m http.server 8000
   ```

3. **Open your browser** and navigate to:
   ```
   http://localhost:8000
   ```

## 🎮 Usage

1. **Generate Music**: Click the "🎵 Start Creating" button
2. **Adjust Parameters**: Use the sliders to modify BPM and style intensity
3. **Save Content**:
   - Click "💾 Save Lyrics" to save the generated lyrics
   - Click "⚙️ Save Config" to save the song configuration
4. **Stop Playing**: Click the "⏸️ Stop" button to end playback

### Keyboard Shortcuts

- **Spacebar**: Toggle play/pause

## 📁 Project Structure

```
WorstBunny/
├── index.html          # Main HTML file
├── style.css           # CSS styles
├── script.js           # Main JavaScript logic
├── data/               # Datasets
│   ├── patterns.json   # Rhythm patterns
│   ├── chords.json     # Chord progressions
│   └── vocabulary.json # Spanish vocabulary
├── lib/                # Library folder (uses CDN)
├── sounds/             # Audio samples folder
├── img/                # Image resources
├── README.md           # This file
└── LICENSE             # MIT License
```

## 🎼 Music Generation Process

1. **Rhythm Generation**: Selects random patterns from `patterns.json`
2. **Harmony Layer**: Creates chord progressions from `chords.json`
3. **Bass Line**: Generates bass notes based on chord roots and fifths
4. **Lyrics Generation**: Combines Spanish vocabulary from `vocabulary.json` with templates
5. **Playback**: Uses Tone.js Transport for synchronized playback

## 🔧 Customization

You can customize the music generation by modifying the JSON files in the `data/` folder:

- **patterns.json**: Add or edit rhythm patterns
- **chords.json**: Modify chord progressions
- **vocabulary.json**: Update Spanish vocabulary and rhyming words

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🤝 Contributing

Contributions are welcome! Feel free to fork the repository and submit pull requests.

## 📧 Contact

For any questions or feedback, please open an issue on GitHub.

## 🙏 Acknowledgments

- Inspired by Bad Bunny's unique reggaeton style
- Built with [Tone.js](https://tonejs.github.io/)
- Designed for learning and entertainment purposes

---

**Disclaimer**: This project is for learning and entertainment purposes only. All generated music and lyrics are AI-created and may not reflect the views or style of Bad Bunny himself.
