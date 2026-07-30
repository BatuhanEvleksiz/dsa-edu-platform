// ============================================
// AVL Tree Implementation
// ============================================
class AVLNode {
    constructor(value) {
        this.value = value;
        this.left = null;
        this.right = null;
        this.height = 1;
    }
}

class AVLTreeStructure {
    constructor() {
        this.root = null;
        this.operations = 0;
        this.rotations = 0;
    }

    getHeight(node) {
        return node ? node.height : 0;
    }

    getBalance(node) {
        return node ? this.getHeight(node.left) - this.getHeight(node.right) : 0;
    }

    updateHeight(node) {
        if (node) {
            node.height = Math.max(this.getHeight(node.left), this.getHeight(node.right)) + 1;
        }
    }

    rotateRight(y) {
        this.rotations++;
        const x = y.left;
        const T2 = x.right;

        x.right = y;
        y.left = T2;

        this.updateHeight(y);
        this.updateHeight(x);

        return x;
    }

    rotateLeft(x) {
        this.rotations++;
        const y = x.right;
        const T2 = y.left;

        y.left = x;
        x.right = T2;

        this.updateHeight(x);
        this.updateHeight(y);

        return y;
    }

    insert(node, value, visualizer) {
        this.operations++;

        if (!node) {
            if (visualizer) visualizer.updateStep(`Creating new node with value ${value}`);
            return new AVLNode(value);
        }

        if (value < node.value) {
            if (visualizer) visualizer.updateStep(`${value} < ${node.value}, going to left subtree`);
            node.left = this.insert(node.left, value, visualizer);
        } else if (value > node.value) {
            if (visualizer) visualizer.updateStep(`${value} > ${node.value}, going to right subtree`);
            node.right = this.insert(node.right, value, visualizer);
        } else {
            return node; // Duplicate values not allowed
        }

        this.updateHeight(node);

        const balance = this.getBalance(node);
        
        if (visualizer && Math.abs(balance) > 1) {
            visualizer.updateStep(`Node ${node.value} is unbalanced! Balance factor: ${balance}`);
        }

        // Left Left Case
        if (balance > 1 && value < node.left.value) {
            if (visualizer) visualizer.updateStep(`Left-Left case detected on node ${node.value}. Performing RIGHT rotation...`);
            return this.rotateRight(node);
        }

        // Right Right Case
        if (balance < -1 && value > node.right.value) {
            if (visualizer) visualizer.updateStep(`Right-Right case detected on node ${node.value}. Performing LEFT rotation...`);
            return this.rotateLeft(node);
        }

        // Left Right Case
        if (balance > 1 && value > node.left.value) {
            if (visualizer) visualizer.updateStep(`Left-Right case detected on node ${node.value}. Performing LEFT-RIGHT rotation...`);
            node.left = this.rotateLeft(node.left);
            return this.rotateRight(node);
        }

        // Right Left Case
        if (balance < -1 && value < node.right.value) {
            if (visualizer) visualizer.updateStep(`Right-Left case detected on node ${node.value}. Performing RIGHT-LEFT rotation...`);
            node.right = this.rotateRight(node.right);
            return this.rotateLeft(node);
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
            if (!node.left || !node.right) {
                node = node.left || node.right;
            } else {
                // Node with two children
                let temp = this.findMin(node.right);
                node.value = temp.value;
                node.right = this.delete(node.right, temp.value);
            }
        }

        if (!node) return node;

        this.updateHeight(node);

        const balance = this.getBalance(node);

        // Left Left Case
        if (balance > 1 && this.getBalance(node.left) >= 0) {
            return this.rotateRight(node);
        }

        // Left Right Case
        if (balance > 1 && this.getBalance(node.left) < 0) {
            node.left = this.rotateLeft(node.left);
            return this.rotateRight(node);
        }

        // Right Right Case
        if (balance < -1 && this.getBalance(node.right) <= 0) {
            return this.rotateLeft(node);
        }

        // Right Left Case
        if (balance < -1 && this.getBalance(node.right) > 0) {
            node.right = this.rotateRight(node.right);
            return this.rotateLeft(node);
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
}

// ============================================
// AVL Tree Visualizer
// ============================================
class AVLTreeVisualizer {
    constructor(container) {
        this.container = container;
        this.tree = new AVLTreeStructure();
        this.animationSpeed = 500;
        this.isAnimating = false;
        this.canvas = null;
        this.currentStep = '';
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
                    <h2 class="module-title">AVL Tree Visualization</h2>
                    <p class="module-description">
                        AVL Trees are self-balancing binary search trees where the heights of the two child subtrees 
                        of any node differ by at most one. Named after inventors Adelson-Velsky and Landis, they 
                        guarantee O(log n) search, insertion, and deletion operations through automatic rotations.
                    </p>
                </div>

                <div class="control-panel">
                    <div class="control-row">
                        <div class="input-group">
                            <label for="avlValue">Value:</label>
                            <input type="number" id="avlValue" placeholder="Enter number (1-99)" min="1" max="99">
                        </div>
                        <button class="btn btn-primary" id="avlInsert">Insert</button>
                        <button class="btn btn-danger" id="avlDelete">Delete</button>
                        <button class="btn btn-success" id="avlSearch">Search</button>
                    </div>

                    <div class="control-row">
                        <button class="btn btn-secondary" id="avlRandom">Generate Random</button>
                        <button class="btn btn-secondary" id="avlClear">Clear Tree</button>
                    </div>

                    <div class="speed-control">
                        <div class="speed-label">
                            <span>Animation Speed</span>
                            <span class="speed-value" id="avlSpeedValue">Medium</span>
                        </div>
                        <input type="range" class="speed-slider" id="avlSpeed" min="1" max="100" value="50">
                    </div>
                </div>

                <div class="canvas-container">
                    <div id="visualizationCanvas"></div>
                </div>

                <div class="step-explanation" id="stepExplanation">
                    <strong>Step:</strong> <span id="currentStep">Ready to begin. Insert a value to start.</span>
                </div>

                <div class="info-panel">
                    <div class="info-grid">
                        <div class="info-item">
                            <div class="info-label">Total Nodes</div>
                            <div class="info-value" id="nodeCount">0</div>
                        </div>
                        <div class="info-item">
                            <div class="info-label">Tree Height</div>
                            <div class="info-value" id="treeHeight">0</div>
                        </div>
                        <div class="info-item">
                            <div class="info-label">Operations</div>
                            <div class="info-value" id="operationCount">0</div>
                        </div>
                        <div class="info-item">
                            <div class="info-label">Rotations</div>
                            <div class="info-value" id="rotationCount">0</div>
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

        this.canvas = document.getElementById('visualizationCanvas');
    }

    attachEventListeners() {
        document.getElementById('avlInsert').addEventListener('click', () => this.handleInsert());
        document.getElementById('avlDelete').addEventListener('click', () => this.handleDelete());
        document.getElementById('avlSearch').addEventListener('click', () => this.handleSearch());
        document.getElementById('avlRandom').addEventListener('click', () => this.generateRandom());
        document.getElementById('avlClear').addEventListener('click', () => this.clearTree());
        document.getElementById('avlSpeed').addEventListener('input', (e) => this.updateSpeed(e));
        
        // Allow Enter key to insert
        document.getElementById('avlValue').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.handleInsert();
        });
    }

    updateSpeed(e) {
        const value = parseInt(e.target.value);
        this.animationSpeed = window.Utils.calculateSpeed(value);
        
        const speedText = value < 33 ? 'Slow' : value < 66 ? 'Medium' : 'Fast';
        document.getElementById('avlSpeedValue').textContent = speedText;
    }

    async handleInsert() {
        if (this.isAnimating) return;

        const input = document.getElementById('avlValue');
        const value = window.Utils.validateNumberInput(input.value, 1, 99);
        
        if (value === null) return;

        // Check if value already exists
        if (this.tree.search(this.tree.root, value)) {
            window.Utils.showNotification(`Value ${value} already exists in tree!`, 'error');
            input.value = '';
            return;
        }

        this.isAnimating = true;
        this.updateStep(`Inserting ${value}...`);

        await window.Utils.sleep(this.animationSpeed);
        
        this.tree.root = this.tree.insert(this.tree.root, value, this);
        input.value = '';

        await this.visualizeTree();
        this.updateStep(`Successfully inserted ${value}. Tree rebalanced.`);
        this.updateStats();

        this.isAnimating = false;
        window.Utils.showNotification(`Inserted ${value}`, 'success');
    }

    async handleDelete() {
        if (this.isAnimating) return;

        const input = document.getElementById('avlValue');
        const value = window.Utils.validateNumberInput(input.value, 1, 99);
        
        if (value === null) return;

        if (!this.tree.search(this.tree.root, value)) {
            window.Utils.showNotification(`Value ${value} not found in tree`, 'error');
            return;
        }

        this.isAnimating = true;
        this.updateStep(`Deleting ${value}...`);

        await window.Utils.sleep(this.animationSpeed);
        
        this.tree.root = this.tree.delete(this.tree.root, value);
        input.value = '';

        await this.visualizeTree();
        this.updateStep(`Successfully deleted ${value}. Tree rebalanced.`);
        this.updateStats();

        this.isAnimating = false;
        window.Utils.showNotification(`Deleted ${value}`, 'success');
    }

    async handleSearch() {
        if (this.isAnimating) return;

        const input = document.getElementById('avlValue');
        const value = window.Utils.validateNumberInput(input.value, 1, 99);
        
        if (value === null) return;

        this.isAnimating = true;
        this.updateStep(`Searching for ${value}...`);

        await this.visualizeSearch(value);

        this.isAnimating = false;
    }

    async visualizeSearch(value) {
        let current = this.tree.root;
        const path = [];

        while (current) {
            path.push(current.value);
            await this.highlightNode(current.value, 'comparing');
            await window.Utils.sleep(this.animationSpeed);

            if (value === current.value) {
                await this.highlightNode(current.value, 'visited');
                this.updateStep(`Found ${value} in the tree!`);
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

        this.updateStep(`Value ${value} not found in the tree.`);
        window.Utils.showNotification(`${value} not found`, 'error');
        await window.Utils.sleep(this.animationSpeed);
        await this.visualizeTree();
    }

    generateRandom() {
        if (this.isAnimating) return;
        
        this.clearTree();
        const count = Math.floor(Math.random() * 5) + 5; // 5-10 nodes
        const values = new Set();
        
        while (values.size < count) {
            values.add(Math.floor(Math.random() * 99) + 1);
        }

        values.forEach(value => {
            this.tree.root = this.tree.insert(this.tree.root, value, this);
        });

        this.visualizeTree();
        this.updateStats();
        window.Utils.showNotification(`Generated random tree with ${count} nodes`, 'success');
    }

    clearTree() {
        this.tree = new AVLTreeStructure();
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
        const height = 500;
        const nodeRadius = 25;

        this.drawTree(this.tree.root, width / 2, 50, width / 4, nodeRadius);
    }

    drawTree(node, x, y, xOffset, nodeRadius, parent = null) {
        if (!node) return;

        // Draw edges first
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

        // Draw node
        const nodeEl = document.createElement('div');
        nodeEl.className = 'tree-node';
        nodeEl.style.left = `${x - nodeRadius}px`;
        nodeEl.style.top = `${y - nodeRadius}px`;

        const circle = document.createElement('div');
        circle.className = 'node-circle';
        circle.textContent = node.value;
        circle.setAttribute('data-value', node.value);

        // Calculate and display balance factor
        const balance = this.tree.getBalance(node);
        const balanceLabel = document.createElement('div');
        balanceLabel.className = 'node-balance';
        balanceLabel.textContent = `BF: ${balance}`;
        balanceLabel.style.fontSize = '0.7rem';
        balanceLabel.style.color = Math.abs(balance) > 1 ? '#ef4444' : '#10b981';

        const label = document.createElement('div');
        label.className = 'node-label';
        label.textContent = `h: ${node.height}`;

        nodeEl.appendChild(circle);
        nodeEl.appendChild(balanceLabel);
        nodeEl.appendChild(label);
        this.canvas.appendChild(nodeEl);

        // Draw children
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
        document.getElementById('currentStep').textContent = message;
    }

    updateStats() {
        document.getElementById('nodeCount').textContent = this.countNodes(this.tree.root);
        document.getElementById('treeHeight').textContent = this.tree.getHeight(this.tree.root);
        document.getElementById('operationCount').textContent = this.tree.operations;
        document.getElementById('rotationCount').textContent = this.tree.rotations;
    }

    countNodes(node) {
        if (!node) return 0;
        return 1 + this.countNodes(node.left) + this.countNodes(node.right);
    }
}

// Export for global access
window.AVLTree = new AVLTreeVisualizer();
