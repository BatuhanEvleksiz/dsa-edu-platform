// ============================================
// Stack & Queue Visualization
// ============================================
class StackQueueVisualizer {
    constructor() {
        this.stack = [];
        this.queue = [];
        this.maxSize = 10;
        this.animationSpeed = 500;
        this.isAnimating = false;
    }

    init(container) {
        this.container = container;
        this.render();
        this.attachEventListeners();
    }

    render() {
        this.container.innerHTML = `
            <div class="visualization-wrapper">
                <div class="module-header">
                    <h2 class="module-title">Stack & Queue Visualization</h2>
                    <p class="module-description">
                        Stacks and Queues are fundamental abstract data types. A Stack follows LIFO (Last In, First Out) 
                        principle - like a stack of plates. A Queue follows FIFO (First In, First Out) principle - 
                        like a line of people waiting. Both are essential for many algorithms and applications.
                    </p>
                </div>

                <div class="control-panel">
                    <div class="control-row">
                        <div class="input-group">
                            <label>Value:</label>
                            <input type="number" id="stackQueueValue" placeholder="Enter number" min="1" max="99">
                        </div>
                        <button class="btn btn-secondary" id="randomGenerate">Generate Random</button>
                        <button class="btn btn-secondary" id="clearBoth">Clear All</button>
                    </div>

                    <div class="speed-control">
                        <div class="speed-label">
                            <span>Animation Speed</span>
                            <span class="speed-value" id="sqSpeedValue">Medium</span>
                        </div>
                        <input type="range" class="speed-slider" id="sqSpeed" min="1" max="100" value="50">
                    </div>
                </div>

                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(400px, 1fr)); gap: 2rem; margin: 2rem 0;">
                    <!-- STACK -->
                    <div class="data-structure-container">
                        <div class="ds-header">
                            <h3>📚 Stack (LIFO)</h3>
                            <p class="ds-subtitle">Last In, First Out</p>
                        </div>

                        <div class="ds-controls">
                            <button class="btn btn-primary" id="stackPush">Push</button>
                            <button class="btn btn-danger" id="stackPop">Pop</button>
                            <button class="btn btn-success" id="stackPeek">Peek</button>
                        </div>

                        <div class="stack-visualization" id="stackViz">
                            <div class="empty-message">Stack is empty</div>
                        </div>

                        <div class="ds-info">
                            <div class="info-row">
                                <span>Size:</span>
                                <span id="stackSize" class="info-value">0</span>
                            </div>
                            <div class="info-row">
                                <span>Top:</span>
                                <span id="stackTop" class="info-value">-</span>
                            </div>
                            <div class="info-row">
                                <span>Status:</span>
                                <span id="stackStatus" class="info-value">Empty</span>
                            </div>
                        </div>
                    </div>

                    <!-- QUEUE -->
                    <div class="data-structure-container">
                        <div class="ds-header">
                            <h3>🎫 Queue (FIFO)</h3>
                            <p class="ds-subtitle">First In, First Out</p>
                        </div>

                        <div class="ds-controls">
                            <button class="btn btn-primary" id="queueEnqueue">Enqueue</button>
                            <button class="btn btn-danger" id="queueDequeue">Dequeue</button>
                            <button class="btn btn-success" id="queueFront">Front</button>
                        </div>

                        <div class="queue-visualization" id="queueViz">
                            <div class="empty-message">Queue is empty</div>
                        </div>

                        <div class="ds-info">
                            <div class="info-row">
                                <span>Size:</span>
                                <span id="queueSize" class="info-value">0</span>
                            </div>
                            <div class="info-row">
                                <span>Front:</span>
                                <span id="queueFrontVal" class="info-value">-</span>
                            </div>
                            <div class="info-row">
                                <span>Status:</span>
                                <span id="queueStatus" class="info-value">Empty</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="step-explanation" id="sqStepExplanation">
                    <strong>Step:</strong> <span id="sqCurrentStep">Enter a value and choose an operation.</span>
                </div>

                <div class="info-panel">
                    <h3 style="margin-bottom: 1rem;">Operations & Complexity:</h3>
                    <div class="info-grid">
                        <div class="info-item">
                            <div class="info-label">Stack Push</div>
                            <div class="info-value">O(1)</div>
                        </div>
                        <div class="info-item">
                            <div class="info-label">Stack Pop</div>
                            <div class="info-value">O(1)</div>
                        </div>
                        <div class="info-item">
                            <div class="info-label">Queue Enqueue</div>
                            <div class="info-value">O(1)</div>
                        </div>
                        <div class="info-item">
                            <div class="info-label">Queue Dequeue</div>
                            <div class="info-value">O(1)</div>
                        </div>
                    </div>
                </div>

                <div class="legend">
                    <div class="legend-item">
                        <div class="legend-color" style="background: var(--node-default);"></div>
                        <span>Normal Element</span>
                    </div>
                    <div class="legend-item">
                        <div class="legend-color" style="background: var(--node-active);"></div>
                        <span>Top/Front (Active)</span>
                    </div>
                    <div class="legend-item">
                        <div class="legend-color" style="background: var(--node-visited);"></div>
                        <span>Recently Added</span>
                    </div>
                </div>
            </div>
        `;

        this.addStyles();
    }

    addStyles() {
        const style = document.createElement('style');
        style.textContent = `
            .data-structure-container {
                background: var(--bg-secondary);
                border: 1px solid var(--border-color);
                border-radius: 16px;
                padding: 1.5rem;
            }

            .ds-header {
                text-align: center;
                margin-bottom: 1.5rem;
                padding-bottom: 1rem;
                border-bottom: 2px solid var(--border-color);
            }

            .ds-header h3 {
                font-size: 1.5rem;
                margin-bottom: 0.5rem;
                color: var(--text-primary);
            }

            .ds-subtitle {
                color: var(--text-tertiary);
                font-size: 0.9rem;
            }

            .ds-controls {
                display: flex;
                gap: 0.5rem;
                margin-bottom: 1.5rem;
                flex-wrap: wrap;
            }

            .ds-controls .btn {
                flex: 1;
                min-width: 80px;
            }

            .stack-visualization {
                min-height: 400px;
                background: var(--bg-primary);
                border-radius: 12px;
                padding: 1rem;
                display: flex;
                flex-direction: column-reverse;
                align-items: center;
                gap: 0.5rem;
                border: 2px solid var(--border-color);
                position: relative;
            }

            .queue-visualization {
                min-height: 400px;
                background: var(--bg-primary);
                border-radius: 12px;
                padding: 1rem;
                display: flex;
                flex-direction: row;
                align-items: center;
                gap: 0.5rem;
                border: 2px solid var(--border-color);
                position: relative;
                overflow-x: auto;
            }

            .stack-item, .queue-item {
                width: 80px;
                height: 60px;
                background: var(--node-default);
                color: white;
                display: flex;
                align-items: center;
                justify-content: center;
                font-weight: 700;
                font-size: 1.5rem;
                border-radius: 8px;
                box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
                transition: all 0.3s ease;
                position: relative;
            }

            .stack-item.top, .queue-item.front {
                background: var(--node-active);
                transform: scale(1.05);
                box-shadow: 0 6px 16px rgba(239, 68, 68, 0.4);
            }

            .stack-item.new, .queue-item.new {
                background: var(--node-visited);
                animation: popIn 0.5s ease;
            }

            .stack-item.removing, .queue-item.removing {
                animation: popOut 0.5s ease forwards;
            }

            @keyframes popIn {
                0% {
                    opacity: 0;
                    transform: translateY(-30px) scale(0.5);
                }
                100% {
                    opacity: 1;
                    transform: translateY(0) scale(1);
                }
            }

            @keyframes popOut {
                0% {
                    opacity: 1;
                    transform: scale(1);
                }
                100% {
                    opacity: 0;
                    transform: scale(0.5);
                }
            }

            .empty-message {
                position: absolute;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                color: var(--text-tertiary);
                font-size: 1rem;
            }

            .ds-info {
                margin-top: 1.5rem;
                background: var(--bg-tertiary);
                padding: 1rem;
                border-radius: 8px;
            }

            .info-row {
                display: flex;
                justify-content: space-between;
                padding: 0.5rem 0;
                border-bottom: 1px solid var(--border-color);
            }

            .info-row:last-child {
                border-bottom: none;
            }

            .info-row .info-value {
                font-weight: 700;
                color: var(--accent-primary);
                font-family: var(--font-mono);
            }

            .item-label {
                position: absolute;
                bottom: -20px;
                font-size: 0.7rem;
                color: var(--text-tertiary);
            }
        `;
        document.head.appendChild(style);
    }

    attachEventListeners() {
        document.getElementById('stackPush').addEventListener('click', () => this.stackPush());
        document.getElementById('stackPop').addEventListener('click', () => this.stackPop());
        document.getElementById('stackPeek').addEventListener('click', () => this.stackPeek());
        
        document.getElementById('queueEnqueue').addEventListener('click', () => this.queueEnqueue());
        document.getElementById('queueDequeue').addEventListener('click', () => this.queueDequeue());
        document.getElementById('queueFront').addEventListener('click', () => this.queueFront());
        
        document.getElementById('randomGenerate').addEventListener('click', () => this.generateRandom());
        document.getElementById('clearBoth').addEventListener('click', () => this.clearBoth());
        document.getElementById('sqSpeed').addEventListener('input', (e) => this.updateSpeed(e));

        document.getElementById('stackQueueValue').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.stackPush();
        });
    }

    updateSpeed(e) {
        const value = parseInt(e.target.value);
        this.animationSpeed = window.Utils.calculateSpeed(value);
        
        const speedText = value < 33 ? 'Slow' : value < 66 ? 'Medium' : 'Fast';
        document.getElementById('sqSpeedValue').textContent = speedText;
    }

    async stackPush() {
        if (this.isAnimating) return;

        const input = document.getElementById('stackQueueValue');
        const value = window.Utils.validateNumberInput(input.value, 1, 99);
        
        if (value === null) return;

        if (this.stack.length >= this.maxSize) {
            window.Utils.showNotification('Stack Overflow! Maximum 10 elements', 'error');
            return;
        }

        this.isAnimating = true;
        this.stack.push(value);
        input.value = '';

        this.updateStep(`Pushed ${value} onto the stack`);
        await this.visualizeStack();
        this.updateStackInfo();

        this.isAnimating = false;
        window.Utils.showNotification(`Pushed ${value}`, 'success');
    }

    async stackPop() {
        if (this.isAnimating) return;
        
        if (this.stack.length === 0) {
            window.Utils.showNotification('Stack Underflow! Stack is empty', 'error');
            return;
        }

        this.isAnimating = true;
        const value = this.stack[this.stack.length - 1];

        this.updateStep(`Popping ${value} from the stack`);
        
        const items = document.querySelectorAll('.stack-item');
        if (items.length > 0) {
            items[items.length - 1].classList.add('removing');
            await window.Utils.sleep(this.animationSpeed);
        }

        this.stack.pop();
        await this.visualizeStack();
        this.updateStackInfo();

        this.isAnimating = false;
        window.Utils.showNotification(`Popped ${value}`, 'success');
    }

    async stackPeek() {
        if (this.stack.length === 0) {
            window.Utils.showNotification('Stack is empty!', 'error');
            return;
        }

        const value = this.stack[this.stack.length - 1];
        this.updateStep(`Top element is: ${value}`);
        window.Utils.showNotification(`Top: ${value}`, 'success');

        const items = document.querySelectorAll('.stack-item');
        if (items.length > 0) {
            items[items.length - 1].style.animation = 'pulse 0.5s ease';
            setTimeout(() => {
                if (items[items.length - 1]) {
                    items[items.length - 1].style.animation = '';
                }
            }, 500);
        }
    }

    async queueEnqueue() {
        if (this.isAnimating) return;

        const input = document.getElementById('stackQueueValue');
        const value = window.Utils.validateNumberInput(input.value, 1, 99);
        
        if (value === null) return;

        if (this.queue.length >= this.maxSize) {
            window.Utils.showNotification('Queue Full! Maximum 10 elements', 'error');
            return;
        }

        this.isAnimating = true;
        this.queue.push(value);
        input.value = '';

        this.updateStep(`Enqueued ${value} to the queue`);
        await this.visualizeQueue();
        this.updateQueueInfo();

        this.isAnimating = false;
        window.Utils.showNotification(`Enqueued ${value}`, 'success');
    }

    async queueDequeue() {
        if (this.isAnimating) return;
        
        if (this.queue.length === 0) {
            window.Utils.showNotification('Queue Underflow! Queue is empty', 'error');
            return;
        }

        this.isAnimating = true;
        const value = this.queue[0];

        this.updateStep(`Dequeuing ${value} from the queue`);
        
        const items = document.querySelectorAll('.queue-item');
        if (items.length > 0) {
            items[0].classList.add('removing');
            await window.Utils.sleep(this.animationSpeed);
        }

        this.queue.shift();
        await this.visualizeQueue();
        this.updateQueueInfo();

        this.isAnimating = false;
        window.Utils.showNotification(`Dequeued ${value}`, 'success');
    }

    async queueFront() {
        if (this.queue.length === 0) {
            window.Utils.showNotification('Queue is empty!', 'error');
            return;
        }

        const value = this.queue[0];
        this.updateStep(`Front element is: ${value}`);
        window.Utils.showNotification(`Front: ${value}`, 'success');

        const items = document.querySelectorAll('.queue-item');
        if (items.length > 0) {
            items[0].style.animation = 'pulse 0.5s ease';
            setTimeout(() => {
                if (items[0]) {
                    items[0].style.animation = '';
                }
            }, 500);
        }
    }

    generateRandom() {
        this.clearBoth();
        const count = Math.floor(Math.random() * 3) + 3; // 3-5 elements
        
        for (let i = 0; i < count; i++) {
            const value = Math.floor(Math.random() * 99) + 1;
            this.stack.push(value);
            this.queue.push(value);
        }

        this.visualizeStack();
        this.visualizeQueue();
        this.updateStackInfo();
        this.updateQueueInfo();
        window.Utils.showNotification(`Generated ${count} random elements`, 'success');
    }

    clearBoth() {
        this.stack = [];
        this.queue = [];
        this.visualizeStack();
        this.visualizeQueue();
        this.updateStackInfo();
        this.updateQueueInfo();
        this.updateStep('Cleared all data structures');
    }

    async visualizeStack() {
        const container = document.getElementById('stackViz');
        container.innerHTML = '';

        if (this.stack.length === 0) {
            container.innerHTML = '<div class="empty-message">Stack is empty</div>';
            return;
        }

        this.stack.forEach((value, index) => {
            const item = document.createElement('div');
            item.className = 'stack-item';
            item.textContent = value;
            
            if (index === this.stack.length - 1) {
                item.classList.add('top');
                const label = document.createElement('div');
                label.className = 'item-label';
                label.textContent = 'TOP';
                item.appendChild(label);
            }

            if (index === this.stack.length - 1) {
                item.classList.add('new');
            }

            container.appendChild(item);
        });
    }

    async visualizeQueue() {
        const container = document.getElementById('queueViz');
        container.innerHTML = '';

        if (this.queue.length === 0) {
            container.innerHTML = '<div class="empty-message">Queue is empty</div>';
            return;
        }

        this.queue.forEach((value, index) => {
            const item = document.createElement('div');
            item.className = 'queue-item';
            item.textContent = value;
            
            if (index === 0) {
                item.classList.add('front');
                const label = document.createElement('div');
                label.className = 'item-label';
                label.textContent = 'FRONT';
                item.appendChild(label);
            }

            if (index === this.queue.length - 1) {
                item.classList.add('new');
                const label = document.createElement('div');
                label.className = 'item-label';
                label.textContent = 'REAR';
                item.appendChild(label);
            }

            container.appendChild(item);
        });
    }

    updateStackInfo() {
        document.getElementById('stackSize').textContent = this.stack.length;
        document.getElementById('stackTop').textContent = this.stack.length > 0 ? this.stack[this.stack.length - 1] : '-';
        document.getElementById('stackStatus').textContent = this.stack.length === 0 ? 'Empty' : 
                                                             this.stack.length >= this.maxSize ? 'Full' : 'Active';
    }

    updateQueueInfo() {
        document.getElementById('queueSize').textContent = this.queue.length;
        document.getElementById('queueFrontVal').textContent = this.queue.length > 0 ? this.queue[0] : '-';
        document.getElementById('queueStatus').textContent = this.queue.length === 0 ? 'Empty' : 
                                                             this.queue.length >= this.maxSize ? 'Full' : 'Active';
    }

    updateStep(message) {
        document.getElementById('sqCurrentStep').textContent = message;
    }
}

window.StackQueueViz = new StackQueueVisualizer();
