// 🐰 WorstBunny - AI生成Bad Bunny风格雷鬼顿音乐

// 全局变量
let isPlaying = false;
let currentBPM = 100;
let styleIntensity = 50;
let currentPattern = null;
let currentChords = null;
let currentLyrics = "";

// Tone.js 乐器和传输控制
let drumSampler = null;
let bassSynth = null;
let chordSynth = null;
let transport = Tone.Transport;

// 初始化应用
document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
    setupEventListeners();
});

// 初始化应用组件
async function initializeApp() {
    // 初始化Tone.js乐器
    initializeInstruments();
    
    // 设置默认BPM
    transport.bpm.value = currentBPM;
    
    // 加载数据集
    await loadDatasets();
}

// 初始化Tone.js乐器
function initializeInstruments() {
    // 鼓组合成器
    drumSampler = new Tone.Sampler({
        urls: {
            kick: "https://tonejs.github.io/audio/drum-samples/CR78/kick.mp3",
            snare: "https://tonejs.github.io/audio/drum-samples/CR78/snare.mp3",
            clap: "https://tonejs.github.io/audio/drum-samples/CR78/clap.mp3",
            hihat: "https://tonejs.github.io/audio/drum-samples/CR78/hihat.mp3",
        },
        baseUrl: "",
        onload: () => {
            console.log("Drum samples loaded");
        }
    }).toDestination();
    
    // 贝斯合成器
    bassSynth = new Tone.Synth({
        oscillator: {
            type: "sawtooth"
        },
        envelope: {
            attack: 0.01,
            decay: 0.1,
            sustain: 0.8,
            release: 0.5
        }
    }).toDestination();
    
    // 和弦合成器
    chordSynth = new Tone.PolySynth(Tone.Synth, {
        oscillator: {
            type: "triangle"
        },
        envelope: {
            attack: 0.2,
            decay: 0.3,
            sustain: 0.7,
            release: 1
        }
    }).toDestination();
}

// 加载数据集
async function loadDatasets() {
    try {
        // 从JSON文件加载数据集
        const patternsResponse = await fetch('data/patterns.json');
        const chordsResponse = await fetch('data/chords.json');
        const vocabularyResponse = await fetch('data/vocabulary.json');
        
        window.patterns = await patternsResponse.json();
        window.chords = await chordsResponse.json();
        window.vocabulary = await vocabularyResponse.json();
        
        console.log("Datasets loaded");
    } catch (error) {
        console.error("Failed to load datasets:", error);
        // 使用默认数据作为后备
        useDefaultData();
    }
}

// 使用默认数据作为后备
function useDefaultData() {
    console.log("Using default data");
    window.patterns = [
        ["kick", "", "", "", "kick", "", "clap", ""],
        ["kick", "", "", "", "kick", "", "snare", ""],
        ["kick", "", "hihat", "", "kick", "", "clap", "hihat"]
    ];
    
    window.chords = [
        ["Am", "F", "C", "G"],
        ["Dm", "Bb", "F", "C"],
        ["Em", "C", "G", "D"]
    ];
    
    window.vocabulary = {
        rhymingWords: {
            "amor": ["dolor", "honor", "favor", "color"],
            "vida": ["salida", "llegada", "nada", "prenda"]
        },
        特色词汇: ["perreo", "chulería", "reggaetón", "dembow"],
        主题关键词: ["fiesta", "desamor", "empoderamiento", "vida"]
    };
}

// 设置事件监听器
function setupEventListeners() {
    // 播放/停止按钮
    const playBtn = document.getElementById('playBtn');
    playBtn.addEventListener('click', togglePlay);
    
    // 保存歌词按钮
    const saveLyricsBtn = document.getElementById('saveLyricsBtn');
    saveLyricsBtn.addEventListener('click', saveLyrics);
    
    // 保存配置按钮
    const saveConfigBtn = document.getElementById('saveConfigBtn');
    saveConfigBtn.addEventListener('click', saveSongConfig);
    
    // BPM滑块
    const bpmSlider = document.getElementById('bpm');
    const bpmValue = document.getElementById('bpmValue');
    bpmSlider.addEventListener('input', (e) => {
        currentBPM = parseInt(e.target.value);
        bpmValue.textContent = currentBPM;
        transport.bpm.value = currentBPM;
    });
    
    // 风格强度滑块
    const styleSlider = document.getElementById('style');
    const styleValue = document.getElementById('styleValue');
    styleSlider.addEventListener('input', (e) => {
        styleIntensity = parseInt(e.target.value);
        styleValue.textContent = styleIntensity;
    });
}

// 切换播放/停止状态
async function togglePlay() {
    const playBtn = document.getElementById('playBtn');
    
    if (!isPlaying) {
        // 开始播放
        isPlaying = true;
        playBtn.textContent = "⏸️ Stop";
        playBtn.classList.add('playing');
        
        // 请求音频上下文
        await Tone.start();
        
        // 生成音乐和歌词
        generateMusic();
        generateLyrics();
        
        // 开始播放
        transport.start();
        
        updateStatus("Playing... 🎵");
    } else {
        // 停止播放
        isPlaying = false;
        playBtn.textContent = "🎵 Start Creating";
        playBtn.classList.remove('playing');
        
        // 停止播放
        transport.stop();
        transport.cancel();
        
        updateStatus("Stopped");
    }
}

// Generate music
function generateMusic() {
    // Randomly select rhythm pattern
    currentPattern = window.patterns[Math.floor(Math.random() * window.patterns.length)];
    
    // Randomly select chord progression
    currentChords = window.chords[Math.floor(Math.random() * window.chords.length)];
    
    // Create drum pattern
    createDrumPattern();
    
    // Create chord progression
    createChordProgression();
    
    // Create bass line
    createBassLine();
}

// Create drum pattern
function createDrumPattern() {
    const drumPart = new Tone.Part((time, drum) => {
        if (drumSampler && drum) {
            drumSampler.triggerAttackRelease(drum, "8n", time);
        }
    }, currentPattern.map((drum, index) => {
        return { time: `${index}*8n`, drum: drum };
    }));
    
    drumPart.loop = true;
    drumPart.loopEnd = "1m";
    drumPart.start(0);
}

// Create chord progression
function createChordProgression() {
    // Chord notes mapping
    const chordNotes = {
        "C": ["C4", "E4", "G4"],
        "Dm": ["D4", "F4", "A4"],
        "Em": ["E4", "G4", "B4"],
        "F": ["F4", "A4", "C5"],
        "G": ["G4", "B4", "D5"],
        "Am": ["A4", "C5", "E5"],
        "Bb": ["Bb4", "D5", "F5"]
    };
    
    const chordPart = new Tone.Part((time, chord) => {
        if (chordSynth && chordNotes[chord]) {
            chordSynth.triggerAttackRelease(chordNotes[chord], "4n", time);
        }
    }, currentChords.map((chord, index) => {
        return { time: `${index}*4n`, chord: chord };
    }));
    
    chordPart.loop = true;
    chordPart.loopEnd = "1m";
    chordPart.start(0);
}

// Create bass line
function createBassLine() {
    // Root notes mapping
    const rootNotes = {
        "C": "C2",
        "Dm": "D2",
        "Em": "E2",
        "F": "F2",
        "G": "G2",
        "Am": "A2",
        "Bb": "Bb2"
    };
    
    // Fifth notes mapping
    const fifthNotes = {
        "C": "G2",
        "Dm": "A2",
        "Em": "B2",
        "F": "C3",
        "G": "D3",
        "Am": "E3",
        "Bb": "F3"
    };
    
    const bassPart = new Tone.Part((time, note) => {
        if (bassSynth && note) {
            bassSynth.triggerAttackRelease(note, "8n", time);
        }
    }, currentChords.flatMap((chord, chordIndex) => {
        // Create 4 eighth notes per chord
        return [
            { time: `${chordIndex*4 + 0}*8n`, note: rootNotes[chord] },
            { time: `${chordIndex*4 + 1}*8n`, note: fifthNotes[chord] },
            { time: `${chordIndex*4 + 2}*8n`, note: rootNotes[chord] },
            { time: `${chordIndex*4 + 3}*8n`, note: fifthNotes[chord] }
        ];
    }));
    
    bassPart.loop = true;
    bassPart.loopEnd = "1m";
    bassPart.start(0);
}

// Generate lyrics
function generateLyrics() {
    // Lyrics templates
    const templates = [
        "{主题} en la {特色词汇}, todo el mundo quiere {rhyming.amor}",
        "Vivo la {主题} con mi {特色词汇}, no hay nada que me detenga",
        "La {特色词汇} es mi vida, {rhyming.vida} es una fiesta",
        "Sigo mi {特色词汇}, hago lo que quiero, {rhyming.perreo} sin miedo",
        "Amor y {特色词汇}, eso es lo que me hace feliz",
        "Bailando {特色词汇}, olvidando el {rhyming.amor}",
        "La {主题} es una {特色词汇}, hay que vivirla al máximo",
        "Con mi {特色词汇} y mi flow, todo el mundo me sigue",
        "La {特色词汇} nunca muere, vive en mi {rhyming.vida}",
        "Bailando {特色词汇}, sintiendo el ritmo en mi corazón"
    ];
    
    // Randomly select template
    let template = templates[Math.floor(Math.random() * templates.length)];
    
    // Replace keywords in template
    template = template.replace(/{主题}/g, () => {
        return window.vocabulary.主题关键词[Math.floor(Math.random() * window.vocabulary.主题关键词.length)];
    });
    
    template = template.replace(/{特色词汇}/g, () => {
        return window.vocabulary.特色词汇[Math.floor(Math.random() * window.vocabulary.特色词汇.length)];
    });
    
    // Replace rhyming words
    template = template.replace(/{rhyming\.(\w+)}/g, (match, word) => {
        const rhymes = window.vocabulary.rhymingWords[word] || [];
        return rhymes[Math.floor(Math.random() * rhymes.length)] || word;
    });
    
    currentLyrics = template;
    
    // Display lyrics
    displayLyrics(currentLyrics);
}

// Display lyrics
function displayLyrics(lyrics) {
    const lyricsElement = document.getElementById('lyrics');
    lyricsElement.textContent = lyrics;
    lyricsElement.classList.add('animated');
    
    // Remove animation class to allow re-triggering
    setTimeout(() => {
        lyricsElement.classList.remove('animated');
    }, 500);
}

// Update status information
function updateStatus(status) {
    const statusElement = document.getElementById('statusText');
    statusElement.textContent = status;
}

// Keyboard shortcut support
document.addEventListener('keydown', (e) => {
    // Spacebar to play/stop
    if (e.code === 'Space') {
        e.preventDefault();
        togglePlay();
    }
});

// 文件下载辅助函数
function downloadFile(content, filename, contentType) {
    const blob = new Blob([content], { type: contentType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

// 保存歌词
function saveLyrics() {
    if (!currentLyrics) {
        alert("No lyrics to save! Generate a song first.");
        return;
    }
    
    const filename = `worstbunny-lyrics-${Date.now()}.txt`;
    downloadFile(currentLyrics, filename, 'text/plain');
    console.log("Lyrics saved");
}

// 保存歌曲配置
function saveSongConfig() {
    const config = {
        bpm: currentBPM,
        styleIntensity: styleIntensity,
        pattern: currentPattern,
        chords: currentChords,
        lyrics: currentLyrics,
        timestamp: new Date().toISOString()
    };
    
    const configJson = JSON.stringify(config, null, 2);
    const filename = `worstbunny-config-${Date.now()}.json`;
    downloadFile(configJson, filename, 'application/json');
    console.log("Song config saved");
}

// 清理资源
window.addEventListener('beforeunload', () => {
    if (isPlaying) {
        transport.stop();
        transport.cancel();
    }
    
    // 释放Tone.js资源
    if (drumSampler) drumSampler.dispose();
    if (bassSynth) bassSynth.dispose();
    if (chordSynth) chordSynth.dispose();
});