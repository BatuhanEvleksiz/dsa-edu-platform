// ============================================
// Binary Search Tree Implementation
// ============================================
class BSTNode {
    constructor(value) {
        this.value = value;
        this.left = null;
        this.right = null;
    }
}

class BinarySearchTree {
    constructor() {
        this.root = null;
        this.operations = 0;
    }

    insert(node, value, visualizer = null) {
        this.operations++;
        
        if (!node) {
            if (visualizer) visualizer.updateStep(`Creating new node with value ${value}`);
            return new BSTNode(value);
        }

        if (value < node.value) {
            if (visualizer) visualizer.updateStep(`${value} < ${node.value}, moving to left subtree`);
            node.left = this.insert(node.left, value, visualizer);
        } else if (value > node.value) {
            if (visualizer) visualizer.updateStep(`${value} > ${node.value}, moving to right subtree`);
            node.right = this.insert(node.right, value, visualizer);
        }

        return node;
    }

    delete(node, value) {
        this.operations++;

        if (!node) return node;

        if (value < node.value) {
            node.left = this.delete(node.left, value);
        } else if (value > node.value) {
            node.right = this.delete(node.right, value);
        } else {
            // Node with only one child or no child
            if (!node.left) return node.right;
            if (!node.right) return node.left;

            // Node with two children
            let temp = this.findMin(node.right);
            node.value = temp.value;
            node.right = this.delete(node.right, temp.value);
        }

        return node;
    }

    findMin(node) {
        while (node.left) {
            node = node.left;
        }
        return node;
    }

    search(node, value) {
        this.operations++;
        if (!node) return null;
        if (value === node.value) return node;
        if (value < node.value) return this.search(node.left, value);
        return this.search(node.right, value);
    }

    getHeight(node) {
        if (!node) return 0;
        return 1 + Math.max(this.getHeight(node.left), this.getHeight(node.right));
    }
}

// ============================================
// BST Visualizer
// ============================================
class BSTVisualizer {
    constructor() {
        this.tree = new BinarySearchTree();
        this.animationSpeed = 500;
        this.isAnimating = false;
        this.canvas = null;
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
                    <h2 class="module-title">Binary Search Tree Visualization</h2>
                    <p class="module-description">
                        A Binary Search Tree is a node-based data structure where each node has at most two children.
                        For each node, all values in the left subtree are less than the node's value, and all values
                        in the right subtree are greater. This property makes BSTs efficient for search operations.
                    </p>
                </div>

                <div class="control-panel">
                    <div class="control-row">
                        <div class="input-group">
                            <label for="bstValue">Value:</label>
                            <input type="number" id="bstValue" placeholder="Enter number (1-99)" min="1" max="99">
                        </div>
                        <button class="btn btn-primary" id="bstInsert">Insert</button>
                        <button class="btn btn-danger" id="bstDelete">Delete</button>
                        <button class="btn btn-success" id="bstSearch">Search</button>
                    </div>

                    <div class="control-row">
                        <button class="btn btn-secondary" id="bstRandom">Generate Random</button>
                        <button class="btn btn-secondary" id="bstClear">Clear Tree</button>
                    </div>

                    <div class="speed-control">
                        <div class="speed-label">
                            <span>Animation Speed</span>
                            <span class="speed-value" id="bstSpeedValue">Medium</span>
                        </div>
                        <input type="range" class="speed-slider" id="bstSpeed" min="1" max="100" value="50">
                    </div>
                </div>

                <div class="canvas-container">
                    <div id="bstCanvas"></div>
                </div>

                <div class="step-explanation" id="bstStepExplanation">
                    <strong>Step:</strong> <span id="bstCurrentStep">Ready to begin. Insert a value to start.</span>
                </div>

                <div class="info-panel">
                    <div class="info-grid">
                        <div class="info-item">
                            <div class="info-label">Total Nodes</div>
                            <div class="info-value" id="bstNodeCount">0</div>
                        </div>
                        <div class="info-item">
                            <div class="info-label">Tree Height</div>
                            <div class="info-value" id="bstTreeHeight">0</div>
                        </div>
                        <div class="info-item">
                            <div class="info-label">Operations</div>
                            <div class="info-value" id="bstOperationCount">0</div>
                        </div>
                        <div class="info-item">
                            <div class="info-label">Time Complexity</div>
                            <div class="info-value" style="font-size: 1.2rem;">O(log n)</div>
                        </div>
                    </div>
                </div>

                <div class="legend">
                    <div class="legend-item">
                        <div class="legend-color" style="background: var(--node-default);"></div>
                        <span>Default Node</span>
                    </div>
                    <div class="legend-item">
                        <div class="legend-color" style="background: var(--node-active);"></div>
                        <span>Active/Inserting</span>
                    </div>
                    <div class="legend-item">
                        <div class="legend-color" style="background: var(--node-visited);"></div>
                        <span>Found/Visited</span>
                    </div>
                    <div class="legend-item">
                        <div class="legend-color" style="background: var(--node-compare);"></div>
                        <span>Comparing</span>
                    </div>
                </div>
            </div>
        `;

        this.canvas = document.getElementById('bstCanvas');
    }

    attachEventListeners() {
        document.getElementById('bstInsert').addEventListener('click', () => this.handleInsert());
        document.getElementById('bstDelete').addEventListener('click', () => this.handleDelete());
        document.getElementById('bstSearch').addEventListener('click', () => this.handleSearch());
        document.getElementById('bstRandom').addEventListener('click', () => this.generateRandom());
        document.getElementById('bstClear').addEventListener('click', () => this.clearTree());
        document.getElementById('bstSpeed').addEventListener('input', (e) => this.updateSpeed(e));
        
        document.getElementById('bstValue').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.handleInsert();
        });
    }

    updateSpeed(e) {
        const value = parseInt(e.target.value);
        this.animationSpeed = window.Utils.calculateSpeed(value);
        
        const speedText = value < 33 ? 'Slow' : value < 66 ? 'Medium' : 'Fast';
        document.getElementById('bstSpeedValue').textContent = speedText;
    }

    async handleInsert() {
        if (this.isAnimating) return;

        const input = document.getElementById('bstValue');
        const value = window.Utils.validateNumberInput(input.value, 1, 99);
        
        if (value === null) return;

        if (this.tree.search(this.tree.root, value)) {
            window.Utils.showNotification(`Value ${value} already exists!`, 'error');
            input.value = '';
            return;
        }

        this.isAnimating = true;
        this.updateStep(`Inserting ${value}...`);

        await window.Utils.sleep(this.animationSpeed);
        
        this.tree.root = this.tree.insert(this.tree.root, value, this);
        input.value = '';

        await this.visualizeTree();
        this.updateStep(`Successfully inserted ${value} into BST.`);
        this.updateStats();

        this.isAnimating = false;
        window.Utils.showNotification(`Inserted ${value}`, 'success');
    }

    async handleDelete() {
        if (this.isAnimating) return;

        const input = document.getElementById('bstValue');
        const value = window.Utils.validateNumberInput(input.value, 1, 99);
        
        if (value === null) return;

        if (!this.tree.search(this.tree.root, value)) {
            window.Utils.showNotification(`Value ${value} not found!`, 'error');
            return;
        }

        this.isAnimating = true;
        this.updateStep(`Deleting ${value}...`);

        await window.Utils.sleep(this.animationSpeed);
        
        this.tree.root = this.tree.delete(this.tree.root, value);
        input.value = '';

        await this.visualizeTree();
        this.updateStep(`Successfully deleted ${value}.`);
        this.updateStats();

        this.isAnimating = false;
        window.Utils.showNotification(`Deleted ${value}`, 'success');
    }

    async handleSearch() {
        if (this.isAnimating) return;

        const input = document.getElementById('bstValue');
        const value = window.Utils.validateNumberInput(input.value, 1, 99);
        
        if (value === null) return;

        this.isAnimating = true;
        this.updateStep(`Searching for ${value}...`);

        await this.visualizeSearch(value);

        this.isAnimating = false;
    }

    async visualizeSearch(value) {
        let current = this.tree.root;

        while (current) {
            await this.highlightNode(current.value, 'comparing');
            await window.Utils.sleep(this.animationSpeed);

            if (value === current.value) {
                await this.highlightNode(current.value, 'visited');
                this.updateStep(`Found ${value}!`);
                window.Utils.showNotification(`Found ${value}!`, 'success');
                await window.Utils.sleep(this.animationSpeed * 2);
                await this.visualizeTree();
                return;
            } else if (value < current.value) {
                current = current.left;
            } else {
                current = current.right;
            }
        }

        this.updateStep(`Value ${value} not found.`);
        window.Utils.showNotification(`${value} not found`, 'error');
        await window.Utils.sleep(this.animationSpeed);
        await this.visualizeTree();
    }

    generateRandom() {
        if (this.isAnimating) return;
        
        this.clearTree();
        const count = Math.floor(Math.random() * 5) + 5;
        const values = new Set();
        
        while (values.size < count) {
            values.add(Math.floor(Math.random() * 99) + 1);
        }

        values.forEach(value => {
            this.tree.root = this.tree.insert(this.tree.root, value);
        });

        this.visualizeTree();
        this.updateStats();
        window.Utils.showNotification(`Generated tree with ${count} nodes`, 'success');
    }

    clearTree() {
        this.tree = new BinarySearchTree();
        this.canvas.innerHTML = '';
        this.updateStats();
        this.updateStep('Tree cleared. Ready to begin.');
    }

    async visualizeTree() {
        this.canvas.innerHTML = '';
        
        if (!this.tree.root) {
            this.canvas.innerHTML = '<div style="text-align: center; color: var(--text-tertiary); padding: 2rem;">Tree is empty. Insert values to begin.</div>';
            return;
        }

        const width = this.canvas.offsetWidth || 800;
        const nodeRadius = 25;

        this.drawTree(this.tree.root, width / 2, 50, width / 4, nodeRadius);
    }

    drawTree(node, x, y, xOffset, nodeRadius, parent = null) {
        if (!node) return;

        if (parent) {
            const line = document.createElement('div');
            line.className = 'edge-line';
            
            const angle = Math.atan2(y - parent.y, x - parent.x);
            const length = Math.sqrt(Math.pow(x - parent.x, 2) + Math.pow(y - parent.y, 2));
            
            line.style.width = `${length}px`;
            line.style.left = `${parent.x}px`;
            line.style.top = `${parent.y}px`;
            line.style.transform = `rotate(${angle}rad)`;
            
            this.canvas.appendChild(line);
        }

        const nodeEl = document.createElement('div');
        nodeEl.className = 'tree-node';
        nodeEl.style.left = `${x - nodeRadius}px`;
        nodeEl.style.top = `${y - nodeRadius}px`;

        const circle = document.createElement('div');
        circle.className = 'node-circle';
        circle.textContent = node.value;
        circle.setAttribute('data-value', node.value);

        nodeEl.appendChild(circle);
        this.canvas.appendChild(nodeEl);

        const newXOffset = xOffset / 2;
        if (node.left) {
            this.drawTree(node.left, x - xOffset, y + 100, newXOffset, nodeRadius, { x, y });
        }
        if (node.right) {
            this.drawTree(node.right, x + xOffset, y + 100, newXOffset, nodeRadius, { x, y });
        }
    }

    async highlightNode(value, className) {
        const nodes = this.canvas.querySelectorAll('.node-circle');
        nodes.forEach(node => {
            if (parseInt(node.getAttribute('data-value')) === value) {
                node.className = `node-circle ${className}`;
            }
        });
    }

    updateStep(message) {
        document.getElementById('bstCurrentStep').textContent = message;
    }

    updateStats() {
        document.getElementById('bstNodeCount').textContent = this.countNodes(this.tree.root);
        document.getElementById('bstTreeHeight').textContent = this.tree.getHeight(this.tree.root);
        document.getElementById('bstOperationCount').textContent = this.tree.operations;
    }

    countNodes(node) {
        if (!node) return 0;
        return 1 + this.countNodes(node.left) + this.countNodes(node.right);
    }
}

window.BSTTree = new BSTVisualizer();
