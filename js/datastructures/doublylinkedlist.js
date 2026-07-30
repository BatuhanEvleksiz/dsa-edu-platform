// ============================================
// Doubly Linked List Visualization
// ============================================
class DoublyLinkedListNode {
    constructor(value) {
        this.value = value;
        this.next = null;
        this.prev = null;
    }
}

class DoublyLinkedListStructure {
    constructor() {
        this.head = null;
        this.tail = null;
        this.size = 0;
    }

    insertAtHead(value) {
        const newNode = new DoublyLinkedListNode(value);
        
        if (!this.head) {
            this.head = newNode;
            this.tail = newNode;
        } else {
            newNode.next = this.head;
            this.head.prev = newNode;
            this.head = newNode;
        }
        this.size++;
    }

    insertAtTail(value) {
        const newNode = new DoublyLinkedListNode(value);
        
        if (!this.tail) {
            this.head = newNode;
            this.tail = newNode;
        } else {
            newNode.prev = this.tail;
            this.tail.next = newNode;
            this.tail = newNode;
        }
        this.size++;
    }

    deleteAtHead() {
        if (!this.head) return null;
        
        const value = this.head.value;
        this.head = this.head.next;
        
        if (this.head) {
            this.head.prev = null;
        } else {
            this.tail = null;
        }
        
        this.size--;
        return value;
    }

    deleteAtTail() {
        if (!this.tail) return null;
        
        const value = this.tail.value;
        this.tail = this.tail.prev;
        
        if (this.tail) {
            this.tail.next = null;
        } else {
            this.head = null;
        }
        
        this.size--;
        return value;
    }

    deleteByValue(value) {
        if (!this.head) return false;

        let current = this.head;
        
        while (current) {
            if (current.value === value) {
                if (current.prev) {
                    current.prev.next = current.next;
                } else {
                    this.head = current.next;
                }
                
                if (current.next) {
                    current.next.prev = current.prev;
                } else {
                    this.tail = current.prev;
                }
                
                this.size--;
                return true;
            }
            current = current.next;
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
        let current = this.head;
        let temp = null;

        this.tail = this.head;

        while (current) {
            temp = current.prev;
            current.prev = current.next;
            current.next = temp;
            current = current.prev;
        }

        if (temp) {
            this.head = temp.prev;
        }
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

class DoublyLinkedListVisualizer {
    constructor() {
        this.list = new DoublyLinkedListStructure();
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
                    <h2 class="module-title">Doubly Linked List Visualization</h2>
                    <p class="module-description">
                        A Doubly Linked List is a bidirectional data structure where each node contains data and two pointers:
                        one to the next node and one to the previous node. This allows traversal in both directions and
                        enables efficient insertions/deletions at both ends with O(1) complexity.
                    </p>
                </div>

                <div class="control-panel">
                    <div class="control-row">
                        <div class="input-group">
                            <label>Value:</label>
                            <input type="number" id="dllValue" placeholder="1-99" min="1" max="99">
                        </div>
                    </div>

                    <div class="control-row">
                        <button class="btn btn-primary" id="dllInsertHead">Insert Head</button>
                        <button class="btn btn-primary" id="dllInsertTail">Insert Tail</button>
                    </div>

                    <div class="control-row">
                        <button class="btn btn-danger" id="dllDeleteHead">Delete Head</button>
                        <button class="btn btn-danger" id="dllDeleteTail">Delete Tail</button>
                        <button class="btn btn-danger" id="dllDeleteValue">Delete by Value</button>
                    </div>

                    <div class="control-row">
                        <button class="btn btn-success" id="dllSearch">Search</button>
                        <button class="btn btn-secondary" id="dllReverse">Reverse List</button>
                        <button class="btn btn-secondary" id="dllRandom">Generate Random</button>
                        <button class="btn btn-secondary" id="dllClear">Clear</button>
                    </div>

                    <div class="speed-control">
                        <div class="speed-label">
                            <span>Animation Speed</span>
                            <span class="speed-value" id="dllSpeedValue">Medium</span>
                        </div>
                        <input type="range" class="speed-slider" id="dllSpeed" min="1" max="100" value="50">
                    </div>
                </div>

                <div class="doubly-linked-list-container" id="dllCanvas">
                    <div class="empty-message">List is empty. Insert nodes to begin.</div>
                </div>

                <div class="step-explanation" id="dllStepExplanation">
                    <strong>Step:</strong> <span id="dllCurrentStep">Enter a value and choose an operation.</span>
                </div>

                <div class="info-panel">
                    <div class="info-grid">
                        <div class="info-item">
                            <div class="info-label">Size</div>
                            <div class="info-value" id="dllSize">0</div>
                        </div>
                        <div class="info-item">
                            <div class="info-label">Head Value</div>
                            <div class="info-value" id="dllHead">-</div>
                        </div>
                        <div class="info-item">
                            <div class="info-label">Tail Value</div>
                            <div class="info-value" id="dllTail">-</div>
                        </div>
                        <div class="info-item">
                            <div class="info-label">Max Capacity</div>
                            <div class="info-value">8</div>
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
            .doubly-linked-list-container {
                min-height: 250px;
                background: var(--bg-primary);
                border-radius: 12px;
                padding: 2rem;
                display: flex;
                align-items: center;
                gap: 0.5rem;
                border: 2px solid var(--border-color);
                overflow-x: auto;
                position: relative;
            }

            .dll-node {
                display: flex;
                align-items: center;
                gap: 0.3rem;
                animation: nodeAppear 0.5s ease;
            }

            .dll-node-box {
                display: flex;
                background: var(--node-default);
                border-radius: 8px;
                overflow: hidden;
                box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
                transition: all 0.3s ease;
                position: relative;
            }

            .dll-node-box.head {
                background: var(--node-active);
            }

            .dll-node-box.tail {
                background: var(--accent-secondary);
            }

            .dll-node-box.highlight {
                background: var(--node-visited);
                transform: scale(1.1);
            }

            .dll-node-prev, .dll-node-value, .dll-node-next {
                height: 70px;
                display: flex;
                align-items: center;
                justify-content: center;
                color: white;
            }

            .dll-node-prev, .dll-node-next {
                width: 25px;
                font-size: 0.9rem;
                border-left: 2px solid rgba(255, 255, 255, 0.3);
                border-right: 2px solid rgba(255, 255, 255, 0.3);
            }

            .dll-node-value {
                width: 50px;
                font-weight: 700;
                font-size: 1.3rem;
            }

            .dll-arrows {
                display: flex;
                flex-direction: column;
                gap: 0.2rem;
            }

            .dll-arrow-right, .dll-arrow-left {
                color: var(--accent-primary);
                font-size: 1rem;
                font-weight: 700;
            }

            .dll-null {
                color: var(--text-tertiary);
                font-size: 1rem;
                font-weight: 700;
            }

            .dll-label {
                position: absolute;
                top: 0.5rem;
                background: var(--accent-primary);
                color: white;
                padding: 0.25rem 0.75rem;
                border-radius: 12px;
                font-size: 0.75rem;
                font-weight: 600;
            }

            .dll-label.head-label {
                left: 0.5rem;
            }

            .dll-label.tail-label {
                right: 0.5rem;
                background: var(--accent-secondary);
            }
        `;
        document.head.appendChild(style);
    }

    attachEventListeners() {
        document.getElementById('dllInsertHead').addEventListener('click', () => this.insertHead());
        document.getElementById('dllInsertTail').addEventListener('click', () => this.insertTail());
        document.getElementById('dllDeleteHead').addEventListener('click', () => this.deleteHead());
        document.getElementById('dllDeleteTail').addEventListener('click', () => this.deleteTail());
        document.getElementById('dllDeleteValue').addEventListener('click', () => this.deleteByValue());
        document.getElementById('dllSearch').addEventListener('click', () => this.search());
        document.getElementById('dllReverse').addEventListener('click', () => this.reverse());
        document.getElementById('dllRandom').addEventListener('click', () => this.generateRandom());
        document.getElementById('dllClear').addEventListener('click', () => this.clear());
        document.getElementById('dllSpeed').addEventListener('input', (e) => this.updateSpeed(e));

        document.getElementById('dllValue').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.insertHead();
        });
    }

    updateSpeed(e) {
        const value = parseInt(e.target.value);
        this.animationSpeed = window.Utils.calculateSpeed(value);
        
        const speedText = value < 33 ? 'Slow' : value < 66 ? 'Medium' : 'Fast';
        document.getElementById('dllSpeedValue').textContent = speedText;
    }

    async insertHead() {
        if (this.isAnimating) return;

        const input = document.getElementById('dllValue');
        const value = window.Utils.validateNumberInput(input.value, 1, 99);
        
        if (value === null) return;

        if (this.list.size >= this.maxNodes) {
            window.Utils.showNotification('List full! Maximum 8 nodes', 'error');
            return;
        }

        this.isAnimating = true;
        this.updateStep(`Inserting ${value} at head. Updating head and prev pointers...`);
        
        this.list.insertAtHead(value);
        input.value = '';

        await this.visualizeList();
        this.updateInfo();
        this.updateStep(`Inserted ${value} at head. Previous head's prev pointer updated.`);

        this.isAnimating = false;
        window.Utils.showNotification(`Inserted ${value} at head`, 'success');
    }

    async insertTail() {
        if (this.isAnimating) return;

        const input = document.getElementById('dllValue');
        const value = window.Utils.validateNumberInput(input.value, 1, 99);
        
        if (value === null) return;

        if (this.list.size >= this.maxNodes) {
            window.Utils.showNotification('List full! Maximum 8 nodes', 'error');
            return;
        }

        this.isAnimating = true;
        this.updateStep(`Inserting ${value} at tail. Updating tail and next pointers...`);
        
        this.list.insertAtTail(value);
        input.value = '';

        await this.visualizeList();
        this.updateInfo();
        this.updateStep(`Inserted ${value} at tail. Previous tail's next pointer updated.`);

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
        this.updateStep(`Deleting head node (${value}). Updating head and prev pointers...`);

        await window.Utils.sleep(this.animationSpeed / 2);
        this.list.deleteAtHead();

        await this.visualizeList();
        this.updateInfo();
        this.updateStep(`Deleted head node (${value}). New head's prev pointer set to null.`);

        this.isAnimating = false;
        window.Utils.showNotification(`Deleted ${value}`, 'success');
    }

    async deleteTail() {
        if (this.isAnimating || this.list.size === 0) {
            window.Utils.showNotification('List is empty!', 'error');
            return;
        }

        this.isAnimating = true;
        const value = this.list.tail.value;
        this.updateStep(`Deleting tail node (${value}). Updating tail and next pointers...`);

        await window.Utils.sleep(this.animationSpeed / 2);
        this.list.deleteAtTail();

        await this.visualizeList();
        this.updateInfo();
        this.updateStep(`Deleted tail node (${value}). New tail's next pointer set to null.`);

        this.isAnimating = false;
        window.Utils.showNotification(`Deleted ${value}`, 'success');
    }

    async deleteByValue() {
        if (this.isAnimating) return;

        const input = document.getElementById('dllValue');
        const value = window.Utils.validateNumberInput(input.value, 1, 99);
        
        if (value === null) return;

        if (this.list.search(value) === -1) {
            window.Utils.showNotification(`Value ${value} not found`, 'error');
            return;
        }

        this.isAnimating = true;
        this.updateStep(`Deleting node with value ${value}. Updating prev and next pointers...`);

        await window.Utils.sleep(this.animationSpeed / 2);
        this.list.deleteByValue(value);
        input.value = '';

        await this.visualizeList();
        this.updateInfo();
        this.updateStep(`Deleted node (${value}). Adjacent nodes' pointers reconnected.`);

        this.isAnimating = false;
        window.Utils.showNotification(`Deleted ${value}`, 'success');
    }

    async search() {
        if (this.isAnimating) return;

        const input = document.getElementById('dllValue');
        const value = window.Utils.validateNumberInput(input.value, 1, 99);
        
        if (value === null) return;

        this.isAnimating = true;
        const position = this.list.search(value);

        if (position === -1) {
            this.updateStep(`Value ${value} not found in list`);
            window.Utils.showNotification(`${value} not found`, 'error');
        } else {
            this.updateStep(`Found ${value} at position ${position}. Can traverse from both head and tail!`);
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
        this.updateStep('Reversing list by swapping next and prev pointers...');

        await window.Utils.sleep(this.animationSpeed);
        this.list.reverse();

        await this.visualizeList();
        this.updateInfo();
        this.updateStep('List reversed! Head and tail swapped, all pointers reversed.');

        this.isAnimating = false;
        window.Utils.showNotification('List reversed', 'success');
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
        window.Utils.showNotification(`Generated list with ${count} nodes`, 'success');
    }

    clear() {
        this.list = new DoublyLinkedListStructure();
        this.visualizeList();
        this.updateInfo();
        this.updateStep('List cleared');
    }

    async visualizeList(highlightIndex = -1) {
        const container = document.getElementById('dllCanvas');
        container.innerHTML = '';

        if (this.list.size === 0) {
            container.innerHTML = '<div class="empty-message">List is empty. Insert nodes to begin.</div>';
            return;
        }

        const headLabel = document.createElement('div');
        headLabel.className = 'dll-label head-label';
        headLabel.textContent = 'HEAD';
        container.appendChild(headLabel);

        const tailLabel = document.createElement('div');
        tailLabel.className = 'dll-label tail-label';
        tailLabel.textContent = 'TAIL';
        container.appendChild(tailLabel);

        // null at start
        const nullStart = document.createElement('div');
        nullStart.className = 'dll-null';
        nullStart.textContent = 'null';
        container.appendChild(nullStart);

        let current = this.list.head;
        let index = 0;

        while (current) {
            // Left arrows
            const arrows = document.createElement('div');
            arrows.className = 'dll-arrows';
            const arrowRight = document.createElement('div');
            arrowRight.className = 'dll-arrow-right';
            arrowRight.textContent = '→';
            const arrowLeft = document.createElement('div');
            arrowLeft.className = 'dll-arrow-left';
            arrowLeft.textContent = '←';
            arrows.appendChild(arrowRight);
            arrows.appendChild(arrowLeft);
            container.appendChild(arrows);

            // Node
            const nodeWrapper = document.createElement('div');
            nodeWrapper.className = 'dll-node';

            const nodeBox = document.createElement('div');
            nodeBox.className = 'dll-node-box';
            
            if (index === 0) nodeBox.classList.add('head');
            if (current === this.list.tail) nodeBox.classList.add('tail');
            if (index === highlightIndex) nodeBox.classList.add('highlight');

            const prevDiv = document.createElement('div');
            prevDiv.className = 'dll-node-prev';
            prevDiv.textContent = '←';

            const valueDiv = document.createElement('div');
            valueDiv.className = 'dll-node-value';
            valueDiv.textContent = current.value;

            const nextDiv = document.createElement('div');
            nextDiv.className = 'dll-node-next';
            nextDiv.textContent = '→';

            nodeBox.appendChild(prevDiv);
            nodeBox.appendChild(valueDiv);
            nodeBox.appendChild(nextDiv);
            nodeWrapper.appendChild(nodeBox);

            container.appendChild(nodeWrapper);

            current = current.next;
            index++;
        }

        // Arrows at end
        const arrowsEnd = document.createElement('div');
        arrowsEnd.className = 'dll-arrows';
        const arrowRightEnd = document.createElement('div');
        arrowRightEnd.className = 'dll-arrow-right';
        arrowRightEnd.textContent = '→';
        const arrowLeftEnd = document.createElement('div');
        arrowLeftEnd.className = 'dll-arrow-left';
        arrowLeftEnd.textContent = '←';
        arrowsEnd.appendChild(arrowRightEnd);
        arrowsEnd.appendChild(arrowLeftEnd);
        container.appendChild(arrowsEnd);

        // null at end
        const nullEnd = document.createElement('div');
        nullEnd.className = 'dll-null';
        nullEnd.textContent = 'null';
        container.appendChild(nullEnd);
    }

    updateInfo() {
        document.getElementById('dllSize').textContent = this.list.size;
        document.getElementById('dllHead').textContent = this.list.head ? this.list.head.value : '-';
        document.getElementById('dllTail').textContent = this.list.tail ? this.list.tail.value : '-';
    }

    updateStep(message) {
        document.getElementById('dllCurrentStep').textContent = message;
    }
}

window.DoublyLinkedListViz = new DoublyLinkedListVisualizer();
