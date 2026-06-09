/**
 * ScratchGenius AI - Core Application Management System
 * Architecture: Event-driven UI State Controller, local Contextual AI Pipeline Emulator,
 * and a declarative CSS/SVG visual block tree parser.
 */

// Global Application Application Configuration State
const AppState = {
    currentMode: 'expert',
    conversations: [],
    activeChatIndex: null,
    shortcutsModalOpen: false
};

// Simulated AI Context Database to match highly specific expert engineering modes
const AISimulationEngine = {
    expert: {
        title: "Scratch Expert Mode",
        icon: "fa-brain",
        respond: (prompt) => {
            if(prompt.toLowerCase().includes('raycast') || prompt.toLowerCase().includes('3d')) {
                return {
                    text: "<p>Raycasting inside Scratch requires intense vector mapping within 1D arrays to coordinate perspective changes. Here is your fast-execution ray calculation loop structure:</p>",
                    blocks: [
                        { type: 'events', shape: 'hat', text: 'when green flag clicked' },
                        { type: 'custom', shape: 'stack', text: 'Render Raycaster [View Angle: 45]' },
                        { type: 'control', shape: 'c-start', text: 'repeat until <touching [Level Boundary v]?>' },
                        { type: 'motion', shape: 'stack', text: 'move (3) steps' },
                        { type: 'variables', shape: 'stack', text: 'change [Distance v] by (3)' },
                        { type: 'control', shape: 'c-end' }
                    ]
                };
            }
            return {
                text: `<p>Engine compiled successfully. Here is an optimized variable synchronization script for your requirements:</p>`,
                blocks: [
                    { type: 'events', shape: 'hat', text: 'when I receive [Sync Tick v]' },
                    { type: 'variables', shape: 'stack', text: 'set [Global Clock v] to (timer)' },
                    { type: 'control', shape: 'c-start', text: 'if <(Global Clock) > [Target Horizon]> then' },
                    { type: 'looks', shape: 'stack', text: 'say [Frame Drift Corrected!] for (1) secs' },
                    { type: 'control', shape: 'c-end' }
                ]
            };
        }
    },
    game: {
        title: "Game Design Mode",
        icon: "fa-gamepad",
        respond: (prompt) => {
            return {
                text: `<p><strong>Game Design Matrix initialized.</strong> For this style of mechanics, it's vital to build dynamic object pools using clone systems. Here is an execution stack template to handle sprite life-cycles automatically without frame drops:</p>`,
                blocks: [
                    { type: 'control', shape: 'hat', text: 'when I start as a clone' },
                    { type: 'looks', shape: 'stack', text: 'switch costume to [Active Particle v]' },
                    { type: 'variables', shape: 'stack', text: 'set [Y-Velocity v] to (pick random (5) to (15))' },
                    { type: 'control', shape: 'c-start', text: 'repeat until <(Y-Velocity) < [0]>' },
                    { type: 'motion', shape: 'stack', text: 'change y by (Y-Velocity)' },
                    { type: 'variables', shape: 'stack', text: 'change [Y-Velocity v] by (-1)' },
                    { type: 'control', shape: 'c-end' },
                    { type: 'control', shape: 'stack', text: 'delete this clone' }
                ]
            };
        }
    },
    bug: {
        title: "Bug Fix Mode",
        icon: "fa-bug-slash",
        respond: (prompt) => {
            return {
                text: `<p><strong>Bug Diagnosed:</strong> Your collision system is falling through platforms because acceleration updates before validation checks. You need to instantly reverse the offset velocity upon detection. Use this standard alignment fix loop:</p>`,
                blocks: [
                    { type: 'control', shape: 'c-start', text: 'if <touching [Ground Solid v]?> then' },
                    { type: 'control', shape: 'c-start', text: 'repeat until <not <touching [Ground Solid v]?>>' },
                    { type: 'motion', shape: 'stack', text: 'change y by (1)' },
                    { type: 'control', shape: 'c-end' },
                    { type: 'variables', shape: 'stack', text: 'set [Velocity Y v] to (0)' },
                    { type: 'control', shape: 'c-end' }
                ]
            };
        }
    },
    analyzer: {
        title: "Project Analyzer Mode",
        icon: "fa-chart-simple",
        respond: (prompt) => {
            return {
                text: `<p><strong>Analysis Metric System Log:</strong> Analysis run executed on local assets. No infinite structural recursion faults detected. Optimization index at 94%. Broadcast queues present no execution deadlocks.</p>`,
                blocks: [
                    { type: 'events', shape: 'hat', text: 'when green flag clicked' },
                    { type: 'variables', shape: 'stack', text: 'set [Project Health Rating v] to (100)' }
                ]
            };
        }
    },
    tutorial: {
        title: "Tutorial Mode",
        icon: "fa-graduation-cap",
        respond: (prompt) => {
            return {
                text: `<p>Let's unlock the core logic of <strong>Variables & Loops</strong>. Think of a variable as a labeled storage vault. Watch how this block increments points dynamically when criteria conditions evaluate to true:</p>`,
                blocks: [
                    { type: 'control', shape: 'c-start', text: 'if <touching [Collectible Target v]?> then' },
                    { type: 'variables', shape: 'stack', text: 'change [Player Score v] by (10)' },
                    { type: 'events', shape: 'stack', text: 'broadcast [Update Counter UI v]' },
                    { type: 'control', shape: 'c-end' }
                ]
            };
        }
    },
    optimize: {
        title: "Optimization Mode",
        icon: "fa-bolt",
        respond: (prompt) => {
            return {
                text: `<p><strong>Optimization Directive:</strong> Avoid excessive calculation tasks directly inside your project update loop. Instead, move your vector arithmetic into a non-refresh Custom Block to bypass standard structural frames limits:</p>`,
                blocks: [
                    { type: 'custom', shape: 'hat', text: 'define UltraFastMath Calculations' },
                    { type: 'operators', shape: 'stack', text: 'set [Hypotenuse Output v] to ([sqrt v] of (((X) * (X)) + ((Y) * (Y))))' }
                ]
            };
        }
    }
};

// --- Initialization Logic ---
document.addEventListener('DOMContentLoaded', () => {
    initDOMEventListeners();
    setupDragAndDrop();
    startNewProjectSession();
});

// --- Register System Dom Controllers ---
function initDOMEventListeners() {
    // Mode Switching Selector Elements
    document.querySelectorAll('.mode-item').forEach(element => {
        element.addEventListener('click', (e) => {
            const targetMode = e.currentTarget.getAttribute('data-mode');
            switchAIMode(targetMode);
        });
    });

    // Special Fast Action Floating Toolbars
    document.querySelectorAll('.tool-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const requestedTool = btn.getAttribute('data-tool');
            executeQuickToolSequence(requestedTool);
        });
    });

    // Chat Actions Dispatch triggers
    document.getElementById('sendBtn').addEventListener('click', handleUserPromptSubmission);
    document.getElementById('userInput').addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && e.ctrlKey) {
            e.preventDefault();
            handleUserPromptSubmission();
        }
    });

    // Secondary Toolbar Commands
    document.getElementById('newChatBtn').addEventListener('click', startNewProjectSession);
    document.getElementById('exportChatBtn').addEventListener('click', exportConversationLogs);
    document.getElementById('saveProjectBtn').addEventListener('click', saveCanvasArchitectureLocally);
    
    // Modal Overlay Toggles
    document.getElementById('shortcutsBtn').addEventListener('click', () => toggleModal(true));
    document.getElementById('closeModalBtn').addEventListener('click', () => toggleModal(false));
    
    // Quick Event Filter Field
    document.getElementById('chatSearch').addEventListener('input', runSearchQueryFilter);

    // Global Hotkey Binding Map
    window.addEventListener('keydown', (e) => {
        if (e.ctrlKey && e.key === 'i') {
            e.preventDefault();
            startNewProjectSession();
        }
        if (e.ctrlKey && e.key === 'b') {
            e.preventDefault();
            executeQuickToolSequence('block-gen');
        }
        if (e.key === 'Escape') {
            toggleModal(false);
        }
    });
}

// --- Mode Mutation Handler ---
function switchAIMode(modeKey) {
    if(!AISimulationEngine[modeKey]) return;
    
    AppState.currentMode = modeKey;
    document.querySelectorAll('.mode-item').forEach(el => el.classList.remove('active'));
    document.querySelector(`[data-mode="${modeKey}"]`).classList.add('active');
    
    const config = AISimulationEngine[modeKey];
    const iconEl = document.getElementById('currentModeIcon');
    iconEl.className = `fa-solid ${config.icon}`;
    document.getElementById('currentModeText').innerText = config.title;
}

// --- Chat Log and Interaction Controller ---
function handleUserPromptSubmission() {
    const inputEl = document.getElementById('userInput');
    const userPrompt = inputEl.value.trim();
    if (!userPrompt) return;

    // Output User Input in message pipeline
    appendMessageNode(userPrompt, 'user');
    inputEl.value = '';

    // Cache to active dataset storage array
    AppState.conversations.push({ sender: 'user', content: userPrompt });
    updateHistorySidebar(userPrompt);

    // Render local computational loading context
    const indicator = renderTypingIndicator();
    
    setTimeout(() => {
        indicator.remove();
        
        // Execute dynamic generation routing rule matrix
        const responseData = AISimulationEngine[AppState.currentMode].respond(userPrompt);
        appendMessageNode(responseData.text, 'ai');
        
        AppState.conversations.push({ sender: 'ai', content: responseData.text });

        if (responseData.blocks && responseData.blocks.length > 0) {
            renderScratchBlockTree(responseData.blocks);
        }
    }, 1100);
}

function appendMessageNode(textHTML, characterType) {
    const wrapper = document.getElementById('chatMessages');
    const msgNode = document.createElement('div');
    msgNode.className = `message ${characterType}-message`;
    
    const icon = characterType === 'ai' ? 'fa-robot' : 'fa-user';
    
    msgNode.innerHTML = `
        <div class="message-avatar"><i class="fa-solid ${icon}"></i></div>
        <div class="message-content">${textHTML}</div>
    `;
    
    wrapper.appendChild(msgNode);
    wrapper.scrollTop = wrapper.scrollHeight;
}

function renderTypingIndicator() {
    const wrapper = document.getElementById('chatMessages');
    const rawNode = document.createElement('div');
    rawNode.className = "message ai-message typing-container";
    rawNode.innerHTML = `
        <div class="message-avatar"><i class="fa-solid fa-robot"></i></div>
        <div class="message-content">
            <div class="typing-indicator">
                <div class="typing-dot"></div>
                <div class="typing-dot"></div>
                <div class="typing-dot"></div>
            </div>
        </div>
    `;
    wrapper.appendChild(rawNode);
    wrapper.scrollTop = wrapper.scrollHeight;
    return rawNode;
}

// --- Native Interactive Scratch Blocks Compiler ---
function renderScratchBlockTree(blocksConfigArray) {
    const canvas = document.getElementById('workspaceCanvas');
    canvas.innerHTML = ''; // Wipe original layout notices
    
    const executionStack = document.createElement('div');
    executionStack.className = "scratch-stack";

    let activeCParentStack = null;

    blocksConfigArray.forEach(blockData => {
        // Construct native framework elements
        const blockNode = document.createElement('div');
        blockNode.className = `scratch-block block-${blockData.type}`;
        if(blockData.shape === 'hat') blockNode.classList.add('block-hat');

        // Form format tokens via regex logic split sequences
        const processedHTML = blockData.text.replace(/\(([^)]+)\)/g, '<span class="block-input-value">$1</span>')
                                            .replace(/\[([^\]]+)\]/g, '$1');
        blockNode.innerHTML = processedHTML;

        // Context Struct Router Check for programmatic Structural Loop C-blocks
        if (blockData.shape === 'c-start') {
            const cWrap = document.createElement('div');
            cWrap.className = "block-c-wrap";
            
            blockNode.classList.add('block-control');
            cWrap.appendChild(blockNode);
            
            const cBody = document.createElement('div');
            cBody.className = "block-c-body";
            cWrap.appendChild(cBody);
            
            executionStack.appendChild(cWrap);
            activeCParentStack = cBody; // Change target sink anchor inside structural indentation
        } else if (blockData.shape === 'c-end') {
            if(activeCParentStack) {
                const foot = document.createElement('div');
                foot.className = "block-c-foot";
                activeCParentStack.parentNode.appendChild(foot);
                activeCParentStack = null; // Snap execution back out to main timeline trunk lines
            }
        } else {
            if (activeCParentStack) {
                activeCParentStack.appendChild(blockNode);
            } else {
                executionStack.appendChild(blockNode);
            }
        }
    });

    canvas.appendChild(executionStack);
}

// --- Quick Auxiliary System Components Tools Runtime Mapping ---
function executeQuickToolSequence(toolCodeName) {
    switchAIMode('expert'); // Fast routing shift parameter
    const inputEl = document.getElementById('userInput');
    
    switch (toolCodeName) {
        case 'block-gen':
            inputEl.value = "Compile custom block with inputs (Speed) and (Direction) that runs dynamic boundary path calculations.";
            break;
        case 'idea-gen':
            inputEl.value = "Brainstorm 3 unique isometric Scratch advanced game frameworks utilizing matrix saving layers.";
            break;
        case 'sprite-assist':
            inputEl.value = "Give SVG vector coordinate values to construct a futuristic cyberpunk mecha engine boss sprite.";
            break;
        case 'debugger':
            switchAIMode('bug');
            inputEl.value = "Fix velocity sticking issue inside my platformer project when scaling steep 90 degree walls.";
            break;
    }
    handleUserPromptSubmission();
}

// --- Drag & Drop Subsystem Interface ---
function setupDragAndDrop() {
    const zone = document.getElementById('dropzone');
    const container = document.querySelector('.chat-container');

    container.addEventListener('dragenter', (e) => { e.preventDefault(); zone.classList.add('active'); });
    zone.addEventListener('dragleave', () => zone.classList.remove('active'));
    zone.addEventListener('dragover', (e) => e.preventDefault());
    
    zone.addEventListener('drop', (e) => {
        e.preventDefault();
        zone.classList.remove('active');
        
        const droppedFiles = e.dataTransfer.files;
        if(droppedFiles.length > 0 && droppedFiles[0].name.endsWith('.sb3')) {
            switchAIMode('analyzer');
            appendMessageNode(`📦 File Detected: <code>${droppedFiles[0].name}</code> uploaded successfully. Starting code compilation parsing step...`, 'user');
            handleUserPromptSubmission();
        } else {
            alert('Unsupported Format Engine Core Warning: Please inject official Scratch project file payloads (.sb3 format only).');
        }
    });
}

// --- File Stream / Backup Utilities Management ---
function startNewProjectSession() {
    AppState.conversations = [];
    document.getElementById('chatMessages').innerHTML = `
        <div class="message ai-message">
            <div class="message-avatar"><i class="fa-solid fa-robot"></i></div>
            <div class="message-content">
                <p>System Space Wiped. ScratchGenius Terminal Core instances stand online.</p>
            </div>
        </div>
    `;
    document.getElementById('workspaceCanvas').innerHTML = `
        <div class="empty-canvas-notice">
            <i class="fa-solid fa-wand-magic-sparkles"></i>
            <p>Generate functional code or open special tools to render interactive visual block blueprints here.</p>
        </div>
    `;
}

function updateHistorySidebar(textSummaryPrompt) {
    const logs = document.getElementById('historyList');
    const shortText = textSummaryPrompt.substring(0, 28) + (textSummaryPrompt.length > 28 ? '...' : '');
    const logNode = document.createElement('div');
    logNode.className = "history-item";
    logNode.innerHTML = `<i class="fa-solid fa-message"></i> ${shortText}`;
    logs.insertBefore(logNode, logs.firstChild);
}

function runSearchQueryFilter(e) {
    const term = e.target.value.toLowerCase();
    document.querySelectorAll('.history-item').forEach(item => {
        const matching = item.innerText.toLowerCase().includes(term);
        item.style.display = matching ? 'block' : 'none';
    });
}

function exportConversationLogs() {
    if(AppState.conversations.length === 0) {
        alert("Active conversation space buffer empty. Execution halted.");
        return;
    }
    const blobOutput = new Blob([JSON.stringify(AppState.conversations, null, 2)], { type: 'application/json' });
    const virtualURL = URL.createObjectURL(blobOutput);
    const downloadTriggerAnchor = document.createElement('a');
    downloadTriggerAnchor.href = virtualURL;
    downloadTriggerAnchor.download = `scratchgenius-ai-export-${Date.now()}.json`;
    downloadTriggerAnchor.click();
}

function saveCanvasArchitectureLocally() {
    const rawHTMLBlockData = document.getElementById('workspaceCanvas').innerHTML;
    localStorage.setItem('scratchgenius_saved_canvas', rawHTMLBlockData);
    alert('System State Saved: Logic design configurations cached safely to memory matrix.');
}

function toggleModal(openState) {
    const element = document.getElementById('shortcutsModal');
    if(openState) element.classList.add('active');
    else element.classList.remove('active');
}