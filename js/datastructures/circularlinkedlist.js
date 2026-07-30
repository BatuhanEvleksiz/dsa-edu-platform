// ============================================
// Circular Linked List Visualization
// ============================================
class CircularLinkedListNode {
    constructor(value) {
        this.value = value;
        this.next = null;
    }
}

class CircularLinkedListStructure {
    constructor() {
        this.head = null;
        this.size = 0;
    }

    insertAtHead(value) {
        const newNode = new CircularLinkedListNode(value);
        
        if (!this.head) {
            newNode.next = newNode; // Points to itself
            this.head = newNode;
        } else {
            // Find last node
            let current = this.head;
            while (current.next !== this.head) {
                current = current.next;
            }
            
            newNode.next = this.head;
            current.next = newNode;
            this.head = newNode;
        }
        this.size++;
    }

    insertAtTail(value) {
        const newNode = new CircularLinkedListNode(value);
        
        if (!this.head) {
            newNode.next = newNode;
            this.head = newNode;
        } else {
            let current = this.head;
            while (current.next !== this.head) {
                current = current.next;
            }
            
            newNode.next = this.head;
            current.next = newNode;
        }
        this.size++;
    }

    deleteAtHead() {
        if (!this.head) return null;
        
        const value = this.head.value;
        
        if (this.head.next === this.head) {
            // Only one node
            this.head = null;
        } else {
            // Find last node
            let current = this.head;
            while (current.next !== this.head) {
                current = current.next;
            }
            
            current.next = this.head.next;
            this.head = this.head.next;
        }
        
        this.size--;
        return value;
    }

    deleteAtTail() {
        if (!this.head) return null;
        
        if (this.head.next === this.head) {
            const value = this.head.value;
            this.head = null;
            this.size--;
            return value;
        }
        
        let current = this.head;
        let prev = null;
        
        while (current.next !== this.head) {
            prev = current;
            current = current.next;
        }
        
        const value = current.value;
        prev.next = this.head;
        this.size--;
        return value;
    }

    deleteByValue(value) {
        if (!this.head) return false;

        // Check if head contains the value
        if (this.head.value === value) {
            this.deleteAtHead();
            return true;
        }

        let current = this.head.next;
        let prev = this.head;
        
        while (current !== this.head) {
            if (current.value === value) {
                prev.next = current.next;
                this.size--;
                return true;
            }
            prev = current;
            current = current.next;
        }
        
        return false;
    }

    search(value) {
        if (!this.head) return -1;
        
        if (this.head.value === value) return 0;
        
        let current = this.head.next;
        let position = 1;
        
        while (current !== this.head) {
            if (current.value === value) {
                return position;
            }
            current = current.next;
            position++;
        }
        
        return -1;
    }

    toArray() {
        const arr = [];
        if (!this.head) return arr;
        
        arr.push(this.head.value);
        let current = this.head.next;
        
        while (current !== this.head) {
            arr.push(current.value);
            current = current.next;
        }
        
        return arr;
    }

    getTail() {
        if (!this.head) return null;
        
        let current = this.head;
        while (current.next !== this.head) {
            current = current.next;
        }
        return current;
    }
}

class CircularLinkedListVisualizer {
    constructor() {
        this.list = new CircularLinkedListStructure();
        this.maxNodes = 8;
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
                    <h2 class="module-title">Circular Linked List Visualization</h2>
                    <p class="module-description">
                        A Circular Linked List is a variation where the last node points back to the first node, forming a circle.
                        There's no NULL at the end - the tail's next pointer connects to the head. This structure is useful for
                        round-robin scheduling, buffering, and applications requiring continuous cycling through elements.
                    </p>
                </div>

                <div class="control-panel">
                    <div class="control-row">
                        <div class="input-group">
                            <label>Value:</label>
                            <input type="number" id="cllValue" placeholder="1-99" min="1" max="99">
                        </div>
                    </div>

                    <div class="control-row">
                        <button class="btn btn-primary" id="cllInsertHead">Insert Head</button>
                        <button class="btn btn-primary" id="cllInsertTail">Insert Tail</button>
                    </div>

                    <div class="control-row">
                        <button class="btn btn-danger" id="cllDeleteHead">Delete Head</button>
                        <button class="btn btn-danger" id="cllDeleteTail">Delete Tail</button>
                        <button class="btn btn-danger" id="cllDeleteValue">Delete by Value</button>
                    </div>

                    <div class="control-row">
                        <button class="btn btn-success" id="cllSearch">Search</button>
                        <button class="btn btn-secondary" id="cllTraverse">Traverse (Full Circle)</button>
                        <button class="btn btn-secondary" id="cllRandom">Generate Random</button>
                        <button class="btn btn-secondary" id="cllClear">Clear</button>
                    </div>

                    <div class="speed-control">
                        <div class="speed-label">
                            <span>Animation Speed</span>
                            <span class="speed-value" id="cllSpeedValue">Medium</span>
                        </div>
                        <input type="range" class="speed-slider" id="cllSpeed" min="1" max="100" value="50">
                    </div>
                </div>

                <div class="circular-linked-list-container" id="cllCanvas">
                    <div class="empty-message">List is empty. Insert nodes to begin.</div>
                </div>

                <div class="step-explanation" id="cllStepExplanation">
                    <strong>Step:</strong> <span id="cllCurrentStep">Enter a value and choose an operation.</span>
                </div>

                <div class="info-panel">
                    <div class="info-grid">
                        <div class="info-item">
                            <div class="info-label">Size</div>
                            <div class="info-value" id="cllSize">0</div>
                        </div>
                        <div class="info-item">
                            <div class="info-label">Head Value</div>
                            <div class="info-value" id="cllHead">-</div>
                        </div>
                        <div class="info-item">
                            <div class="info-label">Tail Value</div>
                            <div class="info-value" id="cllTail">-</div>
                        </div>
                        <div class="info-item">
                            <div class="info-label">Circular?</div>
                            <div class="info-value" id="cllCircular">-</div>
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
                        <div class="legend-color" style="background: var(--accent-secondary);"></div>
                        <span>Tail Node</span>
                    </div>
                    <div class="legend-item">
                        <div class="legend-color" style="background: var(--node-visited);"></div>
                        <span>Traversing/Found</span>
                    </div>
                </div>
            </div>
        `;

        this.addStyles();
    }

    addStyles() {
        const style = document.createElement('style');
        style.textContent = `
            .circular-linked-list-container {
                min-height: 300px;
                background: var(--bg-primary);
                border-radius: 12px;
                padding: 3rem;
                display: flex;
                flex-wrap: wrap;
                align-items: center;
                justify-content: center;
                gap: 1rem;
                border: 2px solid var(--border-color);
                position: relative;
            }

            .cll-node {
                display: flex;
                align-items: center;
                gap: 0.5rem;
                animation: nodeAppear 0.5s ease;
                position: relative;
            }

            .cll-node-box {
                display: flex;
                background: var(--node-default);
                border-radius: 8px;
                overflow: hidden;
                box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
                transition: all 0.3s ease;
            }

            .cll-node-box.head {
                background: var(--node-active);
            }

            .cll-node-box.tail {
                background: var(--accent-secondary);
            }

            .cll-node-box.highlight {
                background: var(--node-visited);
                transform: scale(1.15);
            }

            .cll-node-value {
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

            .cll-node-next {
                width: 30px;
                height: 60px;
                display: flex;
                align-items: center;
                justify-content: center;
                color: white;
                font-size: 1.2rem;
            }

            .cll-arrow {
                color: var(--accent-primary);
                font-size: 1.5rem;
                font-weight: 700;
            }

            .cll-circular-arrow {
                position: absolute;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                font-size: 4rem;
                color: var(--node-visited);
                opacity: 0.3;
                pointer-events: none;
            }

            .cll-label {
                position: absolute;
                top: -1.5rem;
                background: var(--accent-primary);
                color: white;
                padding: 0.25rem 0.75rem;
                border-radius: 12px;
                font-size: 0.75rem;
                font-weight: 600;
            }

            .cll-label.tail-label {
                background: var(--accent-secondary);
            }

            .cll-back-arrow {
                position: absolute;
                bottom: -2rem;
                left: 50%;
                transform: translateX(-50%);
                font-size: 2rem;
                color: var(--node-visited);
                display: flex;
                align-items: center;
                gap: 0.5rem;
            }

            .cll-back-arrow::before {
                content: '↰';
            }

            .cll-back-arrow::after {
                content: 'back to HEAD';
                font-size: 0.8rem;
                color: var(--text-tertiary);
            }
        `;
        document.head.appendChild(style);
    }

    attachEventListeners() {
        document.getElementById('cllInsertHead').addEventListener('click', () => this.insertHead());
        document.getElementById('cllInsertTail').addEventListener('click', () => this.insertTail());
        document.getElementById('cllDeleteHead').addEventListener('click', () => this.deleteHead());
        document.getElementById('cllDeleteTail').addEventListener('click', () => this.deleteTail());
        document.getElementById('cllDeleteValue').addEventListener('click', () => this.deleteByValue());
        document.getElementById('cllSearch').addEventListener('click', () => this.search());
        document.getElementById('cllTraverse').addEventListener('click', () => this.traverse());
        document.getElementById('cllRandom').addEventListener('click', () => this.generateRandom());
        document.getElementById('cllClear').addEventListener('click', () => this.clear());
        document.getElementById('cllSpeed').addEventListener('input', (e) => this.updateSpeed(e));

        document.getElementById('cllValue').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.insertHead();
        });
    }

    updateSpeed(e) {
        const value = parseInt(e.target.value);
        this.animationSpeed = window.Utils.calculateSpeed(value);
        
        const speedText = value < 33 ? 'Slow' : value < 66 ? 'Medium' : 'Fast';
        document.getElementById('cllSpeedValue').textContent = speedText;
    }

    async insertHead() {
        if (this.isAnimating) return;

        const input = document.getElementById('cllValue');
        const value = window.Utils.validateNumberInput(input.value, 1, 99);
        
        if (value === null) return;

        if (this.list.size >= this.maxNodes) {
            window.Utils.showNotification('List full! Maximum 8 nodes', 'error');
            return;
        }

        this.isAnimating = true;
        this.updateStep(`Inserting ${value} at head. Tail's next will point to new head (circular)...`);
        
        this.list.insertAtHead(value);
        input.value = '';

        await this.visualizeList();
        this.updateInfo();
        this.updateStep(`Inserted ${value} at head. Circular link maintained: tail → head.`);

        this.isAnimating = false;
        window.Utils.showNotification(`Inserted ${value} at head`, 'success');
    }

    async insertTail() {
        if (this.isAnimating) return;

        const input = document.getElementById('cllValue');
        const value = window.Utils.validateNumberInput(input.value, 1, 99);
        
        if (value === null) return;

        if (this.list.size >= this.maxNodes) {
            window.Utils.showNotification('List full! Maximum 8 nodes', 'error');
            return;
        }

        this.isAnimating = true;
        this.updateStep(`Inserting ${value} at tail. New tail will point back to head (circular)...`);
        
        this.list.insertAtTail(value);
        input.value = '';

        await this.visualizeList();
        this.updateInfo();
        this.updateStep(`Inserted ${value} at tail. Circular link: new tail → head.`);

        this.isAnimating = false;
        window.Utils.showNotification(`Inserted ${value} at tail`, 'success');
    }

    async deleteHead() {
        if (this.isAnimating || this.list.size === 0) {
            window.Utils.showNotification('List is empty!', 'error');
            return;
        }

        this.isAnimating = true;
        const value = this.list.head.value;
        this.updateStep(`Deleting head node (${value}). Updating tail's next to new head...`);

        await window.Utils.sleep(this.animationSpeed / 2);
        this.list.deleteAtHead();

        await this.visualizeList();
        this.updateInfo();
        this.updateStep(`Deleted head (${value}). Circular link maintained.`);

        this.isAnimating = false;
        window.Utils.showNotification(`Deleted ${value}`, 'success');
    }

    async deleteTail() {
        if (this.isAnimating || this.list.size === 0) {
            window.Utils.showNotification('List is empty!', 'error');
            return;
        }

        this.isAnimating = true;
        const tail = this.list.getTail();
        const value = tail.value;
        this.updateStep(`Deleting tail node (${value}). New tail will point to head...`);

        await window.Utils.sleep(this.animationSpeed / 2);
        this.list.deleteAtTail();

        await this.visualizeList();
        this.updateInfo();
        this.updateStep(`Deleted tail (${value}). Circular link maintained.`);

        this.isAnimating = false;
        window.Utils.showNotification(`Deleted ${value}`, 'success');
    }

    async deleteByValue() {
        if (this.isAnimating) return;

        const input = document.getElementById('cllValue');
        const value = window.Utils.validateNumberInput(input.value, 1, 99);
        
        if (value === null) return;

        if (this.list.search(value) === -1) {
            window.Utils.showNotification(`Value ${value} not found`, 'error');
            return;
        }

        this.isAnimating = true;
        this.updateStep(`Deleting node with value ${value}. Maintaining circular structure...`);

        await window.Utils.sleep(this.animationSpeed / 2);
        this.list.deleteByValue(value);
        input.value = '';

        await this.visualizeList();
        this.updateInfo();
        this.updateStep(`Deleted node (${value}). Circular link intact.`);

        this.isAnimating = false;
        window.Utils.showNotification(`Deleted ${value}`, 'success');
    }

    async search() {
        if (this.isAnimating) return;

        const input = document.getElementById('cllValue');
        const value = window.Utils.validateNumberInput(input.value, 1, 99);
        
        if (value === null) return;

        this.isAnimating = true;
        const position = this.list.search(value);

        if (position === -1) {
            this.updateStep(`Value ${value} not found after traversing full circle`);
            window.Utils.showNotification(`${value} not found`, 'error');
        } else {
            this.updateStep(`Found ${value} at position ${position} in circular list`);
            await this.visualizeList(position);
            window.Utils.showNotification(`Found ${value} at position ${position}`, 'success');
        }

        this.isAnimating = false;
    }

    async traverse() {
        if (this.isAnimating || this.list.size === 0) {
            window.Utils.showNotification('List is empty!', 'error');
            return;
        }

        this.isAnimating = true;
        this.updateStep('Starting full circle traversal from head...');

        let current = this.list.head;
        let position = 0;

        do {
            this.updateStep(`Visiting node at position ${position}: value = ${current.value}`);
            await this.visualizeList(position);
            await window.Utils.sleep(this.animationSpeed);
            
            current = current.next;
            position++;
        } while (current !== this.list.head);

        this.updateStep(`Completed full circle! Returned to head. Traversed ${position} nodes.`);
        await this.visualizeList();

        this.isAnimating = false;
        window.Utils.showNotification('Traversal complete!', 'success');
    }

    generateRandom() {
        this.clear();
        const count = Math.floor(Math.random() * 3) + 4; // 4-6 nodes
        
        for (let i = 0; i < count; i++) {
            const value = Math.floor(Math.random() * 99) + 1;
            this.list.insertAtTail(value);
        }

        this.visualizeList();
        this.updateInfo();
        window.Utils.showNotification(`Generated circular list with ${count} nodes`, 'success');
    }

    clear() {
        this.list = new CircularLinkedListStructure();
        this.visualizeList();
        this.updateInfo();
        this.updateStep('List cleared');
    }

    async visualizeList(highlightIndex = -1) {
        const container = document.getElementById('cllCanvas');
        container.innerHTML = '';

        if (this.list.size === 0) {
            container.innerHTML = '<div class="empty-message">List is empty. Insert nodes to begin.</div>';
            return;
        }

        // Add circular indicator
        const circularArrow = document.createElement('div');
        circularArrow.className = 'cll-circular-arrow';
        circularArrow.textContent = '↻';
        container.appendChild(circularArrow);

        let current = this.list.head;
        let index = 0;
        const tail = this.list.getTail();

        do {
            const nodeWrapper = document.createElement('div');
            nodeWrapper.className = 'cll-node';

            const nodeBox = document.createElement('div');
            nodeBox.className = 'cll-node-box';
            
            if (current === this.list.head) {
                nodeBox.classList.add('head');
                const label = document.createElement('div');
                label.className = 'cll-label';
                label.textContent = 'HEAD';
                nodeWrapper.appendChild(label);
            }
            
            if (current === tail) {
                nodeBox.classList.add('tail');
                const label = document.createElement('div');
                label.className = 'cll-label tail-label';
                label.textContent = 'TAIL';
                label.style.top = '-1.5rem';
                label.style.left = 'auto';
                label.style.right = '0';
                nodeWrapper.appendChild(label);
            }
            
            if (index === highlightIndex) {
                nodeBox.classList.add('highlight');
            }

            const valueDiv = document.createElement('div');
            valueDiv.className = 'cll-node-value';
            valueDiv.textContent = current.value;

            const nextDiv = document.createElement('div');
            nextDiv.className = 'cll-node-next';
            nextDiv.textContent = '→';

            nodeBox.appendChild(valueDiv);
            nodeBox.appendChild(nextDiv);
            nodeWrapper.appendChild(nodeBox);

            container.appendChild(nodeWrapper);

            // Arrow between nodes (except after tail)
            if (current !== tail) {
                const arrow = document.createElement('div');
                arrow.className = 'cll-arrow';
                arrow.textContent = '→';
                container.appendChild(arrow);
            }

            current = current.next;
            index++;
        } while (current !== this.list.head);

        // Add back arrow from tail to head
        const backArrow = document.createElement('div');
        backArrow.className = 'cll-back-arrow';
        container.appendChild(backArrow);
    }

    updateInfo() {
        document.getElementById('cllSize').textContent = this.list.size;
        document.getElementById('cllHead').textContent = this.list.head ? this.list.head.value : '-';
        
        const tail = this.list.getTail();
        document.getElementById('cllTail').textContent = tail ? tail.value : '-';
        document.getElementById('cllCircular').textContent = this.list.head ? '✓ Yes' : '-';
    }

    updateStep(message) {
        document.getElementById('cllCurrentStep').textContent = message;
    }
}

window.CircularLinkedListViz = new CircularLinkedListVisualizer();
