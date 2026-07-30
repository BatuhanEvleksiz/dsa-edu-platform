// ============================================
// Linked List Visualization
// ============================================
class LinkedListNode {
    constructor(value) {
        this.value = value;
        this.next = null;
    }
}

class LinkedListStructure {
    constructor() {
        this.head = null;
        this.size = 0;
    }

    insertAtHead(value) {
        const newNode = new LinkedListNode(value);
        newNode.next = this.head;
        this.head = newNode;
        this.size++;
    }

    insertAtTail(value) {
        const newNode = new LinkedListNode(value);
        
        if (!this.head) {
            this.head = newNode;
        } else {
            let current = this.head;
            while (current.next) {
                current = current.next;
            }
            current.next = newNode;
        }
        this.size++;
    }

    insertAtPosition(value, position) {
        if (position < 0 || position > this.size) return false;
        
        if (position === 0) {
            this.insertAtHead(value);
            return true;
        }

        const newNode = new LinkedListNode(value);
        let current = this.head;
        let index = 0;

        while (index < position - 1) {
            current = current.next;
            index++;
        }

        newNode.next = current.next;
        current.next = newNode;
        this.size++;
        return true;
    }

    deleteAtHead() {
        if (!this.head) return null;
        
        const value = this.head.value;
        this.head = this.head.next;
        this.size--;
        return value;
    }

    deleteAtTail() {
        if (!this.head) return null;
        
        if (!this.head.next) {
            const value = this.head.value;
            this.head = null;
            this.size--;
            return value;
        }

        let current = this.head;
        while (current.next.next) {
            current = current.next;
        }
        
        const value = current.next.value;
        current.next = null;
        this.size--;
        return value;
    }

    deleteByValue(value) {
        if (!this.head) return false;

        if (this.head.value === value) {
            this.head = this.head.next;
            this.size--;
            return true;
        }

        let current = this.head;
        while (current.next && current.next.value !== value) {
            current = current.next;
        }

        if (current.next) {
            current.next = current.next.next;
            this.size--;
            return true;
        }

        return false;
    }

    search(value) {
        let current = this.head;
        let position = 0;

        while (current) {
            if (current.value === value) {
                return position;
            }
            current = current.next;
            position++;
        }

        return -1;
    }

    reverse() {
        let prev = null;
        let current = this.head;
        let next = null;

        while (current) {
            next = current.next;
            current.next = prev;
            prev = current;
            current = next;
        }

        this.head = prev;
    }

    toArray() {
        const arr = [];
        let current = this.head;
        while (current) {
            arr.push(current.value);
            current = current.next;
        }
        return arr;
    }
}

class LinkedListVisualizer {
    constructor() {
        this.list = new LinkedListStructure();
        this.maxNodes = 10;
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
                    <h2 class="module-title">Linked List Visualization</h2>
                    <p class="module-description">
                        A Linked List is a linear data structure where elements are stored in nodes. Each node contains
                        data and a reference (pointer) to the next node. Unlike arrays, linked lists don't require contiguous
                        memory and allow efficient insertions and deletions at any position.
                    </p>
                </div>

                <div class="control-panel">
                    <div class="control-row">
                        <div class="input-group">
                            <label>Value:</label>
                            <input type="number" id="llValue" placeholder="1-99" min="1" max="99">
                        </div>
                        <div class="input-group">
                            <label>Position:</label>
                            <input type="number" id="llPosition" placeholder="0-${this.maxNodes}" min="0" max="${this.maxNodes}">
                        </div>
                    </div>

                    <div class="control-row">
                        <button class="btn btn-primary" id="llInsertHead">Insert Head</button>
                        <button class="btn btn-primary" id="llInsertTail">Insert Tail</button>
                        <button class="btn btn-primary" id="llInsertPos">Insert at Position</button>
                    </div>

                    <div class="control-row">
                        <button class="btn btn-danger" id="llDeleteHead">Delete Head</button>
                        <button class="btn btn-danger" id="llDeleteTail">Delete Tail</button>
                        <button class="btn btn-danger" id="llDeleteValue">Delete by Value</button>
                    </div>

                    <div class="control-row">
                        <button class="btn btn-success" id="llSearch">Search</button>
                        <button class="btn btn-secondary" id="llReverse">Reverse List</button>
                        <button class="btn btn-secondary" id="llRandom">Generate Random</button>
                        <button class="btn btn-secondary" id="llClear">Clear</button>
                    </div>

                    <div class="speed-control">
                        <div class="speed-label">
                            <span>Animation Speed</span>
                            <span class="speed-value" id="llSpeedValue">Medium</span>
                        </div>
                        <input type="range" class="speed-slider" id="llSpeed" min="1" max="100" value="50">
                    </div>
                </div>

                <div class="linked-list-container" id="llCanvas">
                    <div class="empty-message">List is empty. Insert nodes to begin.</div>
                </div>

                <div class="step-explanation" id="llStepExplanation">
                    <strong>Step:</strong> <span id="llCurrentStep">Enter a value and choose an operation.</span>
                </div>

                <div class="info-panel">
                    <div class="info-grid">
                        <div class="info-item">
                            <div class="info-label">Size</div>
                            <div class="info-value" id="llSize">0</div>
                        </div>
                        <div class="info-item">
                            <div class="info-label">Head Value</div>
                            <div class="info-value" id="llHead">-</div>
                        </div>
                        <div class="info-item">
                            <div class="info-label">Tail Value</div>
                            <div class="info-value" id="llTail">-</div>
                        </div>
                        <div class="info-item">
                            <div class="info-label">Max Capacity</div>
                            <div class="info-value">10</div>
                        </div>
                    </div>
                </div>

                <div class="legend">
                    <div class="legend-item">
                        <div class="legend-color" style="background: var(--node-default);"></div>
                        <span>Normal Node</span>
                    </div>
                    <div class="legend-item">
                        <div class="legend-color" style="background: var(--node-active);"></div>
                        <span>Head Node</span>
                    </div>
                    <div class="legend-item">
                        <div class="legend-color" style="background: var(--node-visited);"></div>
                        <span>Found/Highlighted</span>
                    </div>
                </div>
            </div>
        `;

        this.addStyles();
    }

    addStyles() {
        const style = document.createElement('style');
        style.textContent = `
            .linked-list-container {
                min-height: 200px;
                background: var(--bg-primary);
                border-radius: 12px;
                padding: 2rem;
                display: flex;
                align-items: center;
                gap: 1rem;
                border: 2px solid var(--border-color);
                overflow-x: auto;
                position: relative;
            }

            .ll-node {
                display: flex;
                align-items: center;
                gap: 0.5rem;
                animation: nodeAppear 0.5s ease;
            }

            @keyframes nodeAppear {
                from {
                    opacity: 0;
                    transform: scale(0.5);
                }
                to {
                    opacity: 1;
                    transform: scale(1);
                }
            }

            .ll-node-box {
                display: flex;
                background: var(--node-default);
                border-radius: 8px;
                overflow: hidden;
                box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
                transition: all 0.3s ease;
            }

            .ll-node-box.head {
                background: var(--node-active);
            }

            .ll-node-box.highlight {
                background: var(--node-visited);
                transform: scale(1.1);
            }

            .ll-node-value {
                width: 60px;
                height: 60px;
                display: flex;
                align-items: center;
                justify-content: center;
                color: white;
                font-weight: 700;
                font-size: 1.5rem;
                border-right: 2px solid rgba(255, 255, 255, 0.3);
            }

            .ll-node-next {
                width: 30px;
                height: 60px;
                display: flex;
                align-items: center;
                justify-content: center;
                color: white;
                font-size: 1.2rem;
            }

            .ll-arrow {
                color: var(--accent-primary);
                font-size: 1.5rem;
                font-weight: 700;
            }

            .ll-null {
                color: var(--text-tertiary);
                font-size: 1.2rem;
                font-weight: 700;
            }

            .ll-label {
                position: absolute;
                top: 0.5rem;
                left: 0.5rem;
                background: var(--accent-primary);
                color: white;
                padding: 0.25rem 0.75rem;
                border-radius: 12px;
                font-size: 0.8rem;
                font-weight: 600;
            }

            .empty-message {
                position: absolute;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                color: var(--text-tertiary);
                text-align: center;
            }

            .node-removing {
                animation: nodeRemove 0.5s ease forwards;
            }

            @keyframes nodeRemove {
                to {
                    opacity: 0;
                    transform: scale(0);
                }
            }
        `;
        document.head.appendChild(style);
    }

    attachEventListeners() {
        document.getElementById('llInsertHead').addEventListener('click', () => this.insertHead());
        document.getElementById('llInsertTail').addEventListener('click', () => this.insertTail());
        document.getElementById('llInsertPos').addEventListener('click', () => this.insertAtPosition());
        document.getElementById('llDeleteHead').addEventListener('click', () => this.deleteHead());
        document.getElementById('llDeleteTail').addEventListener('click', () => this.deleteTail());
        document.getElementById('llDeleteValue').addEventListener('click', () => this.deleteByValue());
        document.getElementById('llSearch').addEventListener('click', () => this.search());
        document.getElementById('llReverse').addEventListener('click', () => this.reverse());
        document.getElementById('llRandom').addEventListener('click', () => this.generateRandom());
        document.getElementById('llClear').addEventListener('click', () => this.clear());
        document.getElementById('llSpeed').addEventListener('input', (e) => this.updateSpeed(e));

        document.getElementById('llValue').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.insertHead();
        });
    }

    updateSpeed(e) {
        const value = parseInt(e.target.value);
        this.animationSpeed = window.Utils.calculateSpeed(value);
        
        const speedText = value < 33 ? 'Slow' : value < 66 ? 'Medium' : 'Fast';
        document.getElementById('llSpeedValue').textContent = speedText;
    }

    async insertHead() {
        if (this.isAnimating) return;

        const input = document.getElementById('llValue');
        const value = window.Utils.validateNumberInput(input.value, 1, 99);
        
        if (value === null) return;

        if (this.list.size >= this.maxNodes) {
            window.Utils.showNotification('List full! Maximum 10 nodes', 'error');
            return;
        }

        this.isAnimating = true;
        this.updateStep(`Inserting ${value} at head...`);
        
        this.list.insertAtHead(value);
        input.value = '';

        await this.visualizeList();
        this.updateInfo();
        this.updateStep(`Inserted ${value} at head`);

        this.isAnimating = false;
        window.Utils.showNotification(`Inserted ${value} at head`, 'success');
    }

    async insertTail() {
        if (this.isAnimating) return;

        const input = document.getElementById('llValue');
        const value = window.Utils.validateNumberInput(input.value, 1, 99);
        
        if (value === null) return;

        if (this.list.size >= this.maxNodes) {
            window.Utils.showNotification('List full! Maximum 10 nodes', 'error');
            return;
        }

        this.isAnimating = true;
        this.updateStep(`Inserting ${value} at tail...`);
        
        this.list.insertAtTail(value);
        input.value = '';

        await this.visualizeList();
        this.updateInfo();
        this.updateStep(`Inserted ${value} at tail`);

        this.isAnimating = false;
        window.Utils.showNotification(`Inserted ${value} at tail`, 'success');
    }

    async insertAtPosition() {
        if (this.isAnimating) return;

        const valueInput = document.getElementById('llValue');
        const posInput = document.getElementById('llPosition');
        
        const value = window.Utils.validateNumberInput(valueInput.value, 1, 99);
        const position = parseInt(posInput.value);
        
        if (value === null) return;
        
        if (isNaN(position) || position < 0 || position > this.list.size) {
            window.Utils.showNotification(`Position must be between 0 and ${this.list.size}`, 'error');
            return;
        }

        if (this.list.size >= this.maxNodes) {
            window.Utils.showNotification('List full! Maximum 10 nodes', 'error');
            return;
        }

        this.isAnimating = true;
        this.updateStep(`Inserting ${value} at position ${position}...`);
        
        this.list.insertAtPosition(value, position);
        valueInput.value = '';
        posInput.value = '';

        await this.visualizeList();
        this.updateInfo();
        this.updateStep(`Inserted ${value} at position ${position}`);

        this.isAnimating = false;
        window.Utils.showNotification(`Inserted ${value} at position ${position}`, 'success');
    }

    async deleteHead() {
        if (this.isAnimating || this.list.size === 0) {
            window.Utils.showNotification('List is empty!', 'error');
            return;
        }

        this.isAnimating = true;
        const value = this.list.head.value;
        this.updateStep(`Deleting head node (${value})...`);

        await window.Utils.sleep(this.animationSpeed / 2);
        this.list.deleteAtHead();

        await this.visualizeList();
        this.updateInfo();
        this.updateStep(`Deleted head node (${value})`);

        this.isAnimating = false;
        window.Utils.showNotification(`Deleted ${value}`, 'success');
    }

    async deleteTail() {
        if (this.isAnimating || this.list.size === 0) {
            window.Utils.showNotification('List is empty!', 'error');
            return;
        }

        this.isAnimating = true;
        const arr = this.list.toArray();
        const value = arr[arr.length - 1];
        this.updateStep(`Deleting tail node (${value})...`);

        await window.Utils.sleep(this.animationSpeed / 2);
        this.list.deleteAtTail();

        await this.visualizeList();
        this.updateInfo();
        this.updateStep(`Deleted tail node (${value})`);

        this.isAnimating = false;
        window.Utils.showNotification(`Deleted ${value}`, 'success');
    }

    async deleteByValue() {
        if (this.isAnimating) return;

        const input = document.getElementById('llValue');
        const value = window.Utils.validateNumberInput(input.value, 1, 99);
        
        if (value === null) return;

        if (this.list.search(value) === -1) {
            window.Utils.showNotification(`Value ${value} not found`, 'error');
            return;
        }

        this.isAnimating = true;
        this.updateStep(`Deleting node with value ${value}...`);

        await window.Utils.sleep(this.animationSpeed / 2);
        this.list.deleteByValue(value);
        input.value = '';

        await this.visualizeList();
        this.updateInfo();
        this.updateStep(`Deleted node with value ${value}`);

        this.isAnimating = false;
        window.Utils.showNotification(`Deleted ${value}`, 'success');
    }

    async search() {
        if (this.isAnimating) return;

        const input = document.getElementById('llValue');
        const value = window.Utils.validateNumberInput(input.value, 1, 99);
        
        if (value === null) return;

        this.isAnimating = true;
        const position = this.list.search(value);

        if (position === -1) {
            this.updateStep(`Value ${value} not found in list`);
            window.Utils.showNotification(`${value} not found`, 'error');
        } else {
            this.updateStep(`Found ${value} at position ${position}`);
            await this.visualizeList(position);
            window.Utils.showNotification(`Found ${value} at position ${position}`, 'success');
        }

        this.isAnimating = false;
    }

    async reverse() {
        if (this.isAnimating || this.list.size === 0) {
            window.Utils.showNotification('List is empty!', 'error');
            return;
        }

        this.isAnimating = true;
        this.updateStep('Reversing list...');

        await window.Utils.sleep(this.animationSpeed);
        this.list.reverse();

        await this.visualizeList();
        this.updateInfo();
        this.updateStep('List reversed successfully');

        this.isAnimating = false;
        window.Utils.showNotification('List reversed', 'success');
    }

    generateRandom() {
        this.clear();
        const count = Math.floor(Math.random() * 4) + 4; // 4-7 nodes
        
        for (let i = 0; i < count; i++) {
            const value = Math.floor(Math.random() * 99) + 1;
            this.list.insertAtTail(value);
        }

        this.visualizeList();
        this.updateInfo();
        window.Utils.showNotification(`Generated list with ${count} nodes`, 'success');
    }

    clear() {
        this.list = new LinkedListStructure();
        this.visualizeList();
        this.updateInfo();
        this.updateStep('List cleared');
    }

    async visualizeList(highlightIndex = -1) {
        const container = document.getElementById('llCanvas');
        container.innerHTML = '';

        if (this.list.size === 0) {
            container.innerHTML = '<div class="empty-message">List is empty. Insert nodes to begin.</div>';
            return;
        }

        const label = document.createElement('div');
        label.className = 'll-label';
        label.textContent = 'HEAD';
        container.appendChild(label);

        let current = this.list.head;
        let index = 0;

        while (current) {
            const nodeWrapper = document.createElement('div');
            nodeWrapper.className = 'll-node';

            const nodeBox = document.createElement('div');
            nodeBox.className = 'll-node-box';
            
            if (index === 0) nodeBox.classList.add('head');
            if (index === highlightIndex) nodeBox.classList.add('highlight');

            const valueDiv = document.createElement('div');
            valueDiv.className = 'll-node-value';
            valueDiv.textContent = current.value;

            const nextDiv = document.createElement('div');
            nextDiv.className = 'll-node-next';
            nextDiv.textContent = '→';

            nodeBox.appendChild(valueDiv);
            nodeBox.appendChild(nextDiv);
            nodeWrapper.appendChild(nodeBox);

            if (current.next) {
                const arrow = document.createElement('div');
                arrow.className = 'll-arrow';
                arrow.textContent = '→';
                nodeWrapper.appendChild(arrow);
            }

            container.appendChild(nodeWrapper);

            current = current.next;
            index++;
        }

        const nullDiv = document.createElement('div');
        nullDiv.className = 'll-null';
        nullDiv.textContent = 'null';
        container.appendChild(nullDiv);
    }

    updateInfo() {
        document.getElementById('llSize').textContent = this.list.size;
        document.getElementById('llHead').textContent = this.list.head ? this.list.head.value : '-';
        
        if (this.list.head) {
            let current = this.list.head;
            while (current.next) {
                current = current.next;
            }
            document.getElementById('llTail').textContent = current.value;
        } else {
            document.getElementById('llTail').textContent = '-';
        }
    }

    updateStep(message) {
        document.getElementById('llCurrentStep').textContent = message;
    }
}

window.LinkedListViz = new LinkedListVisualizer();
