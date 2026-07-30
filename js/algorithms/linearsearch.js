// ============================================
// Linear Search Visualization
// ============================================
class LinearSearchVisualizer {
    constructor() {
        this.array = [];
        this.animationSpeed = 500;
        this.isAnimating = false;
        this.comparisons = 0;
    }

    init(container) {
        this.container = container;
        this.render();
        this.attachEventListeners();
        this.generateRandomArray();
    }

    render() {
        this.container.innerHTML = `
            <div class="visualization-wrapper">
                <div class="module-header">
                    <h2 class="module-title">Linear Search Visualization</h2>
                    <p class="module-description">
                        Linear Search, also called sequential search, is the simplest searching algorithm. It checks each
                        element in the array one by one from start to end until the target is found or the array ends.
                        With O(n) time complexity, it works on both sorted and unsorted arrays.
                    </p>
                </div>

                <div class="control-panel">
                    <div class="control-row">
                        <div class="input-group">
                            <label>Array Size:</label>
                            <input type="number" id="lsArraySize" value="15" min="5" max="20">
                        </div>
                        <button class="btn btn-secondary" id="lsGenerateArray">Generate New Array</button>
                    </div>

                    <div class="control-row">
                        <div class="input-group">
                            <label>Search Value:</label>
                            <input type="number" id="lsSearchValue" placeholder="Enter number">
                        </div>
                        <button class="btn btn-primary" id="lsStartSearch">Start Search</button>
                        <button class="btn btn-secondary" id="lsReset">Reset</button>
                    </div>

                    <div class="speed-control">
                        <div class="speed-label">
                            <span>Animation Speed</span>
                            <span class="speed-value" id="lsSpeedValue">Medium</span>
                        </div>
                        <input type="range" class="speed-slider" id="lsSpeed" min="1" max="100" value="50">
                    </div>
                </div>

                <div class="canvas-container">
                    <div id="lsArrayContainer" class="array-container"></div>
                </div>

                <div class="step-explanation" id="lsStepExplanation">
                    <strong>Step:</strong> <span id="lsCurrentStep">Enter a value and click 'Start Search' to begin.</span>
                </div>

                <div class="info-panel">
                    <div class="info-grid">
                        <div class="info-item">
                            <div class="info-label">Array Size</div>
                            <div class="info-value" id="lsArraySizeDisplay">15</div>
                        </div>
                        <div class="info-item">
                            <div class="info-label">Comparisons</div>
                            <div class="info-value" id="lsComparisonCount">0</div>
                        </div>
                        <div class="info-item">
                            <div class="info-label">Current Position</div>
                            <div class="info-value" id="lsCurrentPosition">-</div>
                        </div>
                        <div class="info-item">
                            <div class="info-label">Time Complexity</div>
                            <div class="info-value" style="font-size: 1.2rem;">O(n)</div>
                        </div>
                    </div>
                </div>

                <div class="legend">
                    <div class="legend-item">
                        <div class="legend-color" style="background: var(--node-default);"></div>
                        <span>Not Checked</span>
                    </div>
                    <div class="legend-item">
                        <div class="legend-color" style="background: var(--node-compare);"></div>
                        <span>Checking</span>
                    </div>
                    <div class="legend-item">
                        <div class="legend-color" style="background: var(--node-visited);"></div>
                        <span>Found</span>
                    </div>
                    <div class="legend-item">
                        <div class="legend-color" style="background: var(--text-tertiary);"></div>
                        <span>Checked (Not Match)</span>
                    </div>
                </div>
            </div>
        `;
    }

    attachEventListeners() {
        document.getElementById('lsGenerateArray').addEventListener('click', () => this.generateRandomArray());
        document.getElementById('lsStartSearch').addEventListener('click', () => this.startSearch());
        document.getElementById('lsReset').addEventListener('click', () => this.reset());
        document.getElementById('lsSpeed').addEventListener('input', (e) => this.updateSpeed(e));
        document.getElementById('lsArraySize').addEventListener('change', () => this.generateRandomArray());
        
        document.getElementById('lsSearchValue').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.startSearch();
        });
    }

    updateSpeed(e) {
        const value = parseInt(e.target.value);
        this.animationSpeed = window.Utils.calculateSpeed(value);
        
        const speedText = value < 33 ? 'Slow' : value < 66 ? 'Medium' : 'Fast';
        document.getElementById('lsSpeedValue').textContent = speedText;
    }

    generateRandomArray() {
        const size = parseInt(document.getElementById('lsArraySize').value) || 15;
        this.array = window.Utils.generateRandomArray(size, 1, 50);
        this.comparisons = 0;
        this.updateStats();
        this.visualizeArray();
        this.updateStep('Array generated. Enter a value to search.');
    }

    visualizeArray(current = -1, found = -1, checked = []) {
        const container = document.getElementById('lsArrayContainer');
        container.innerHTML = '';

        this.array.forEach((value, index) => {
            const item = document.createElement('div');
            item.className = 'array-item';
            item.textContent = value;
            item.setAttribute('data-index', index);

            if (index === found) {
                item.classList.add('sorted');
            } else if (index === current) {
                item.classList.add('comparing');
            } else if (checked.includes(index)) {
                item.style.background = 'var(--text-tertiary)';
                item.style.opacity = '0.4';
            }

            container.appendChild(item);
        });
    }

    async startSearch() {
        if (this.isAnimating) return;

        const target = parseInt(document.getElementById('lsSearchValue').value);
        if (isNaN(target)) {
            window.Utils.showNotification('Please enter a valid number', 'error');
            return;
        }

        this.isAnimating = true;
        this.comparisons = 0;
        document.getElementById('lsStartSearch').disabled = true;

        const result = await this.linearSearch(target);

        if (result !== -1) {
            this.updateStep(`Found ${target} at index ${result}!`);
            window.Utils.showNotification(`Found ${target} at index ${result}!`, 'success');
        } else {
            this.updateStep(`${target} not found in the array.`);
            window.Utils.showNotification(`${target} not found`, 'error');
        }

        this.isAnimating = false;
        document.getElementById('lsStartSearch').disabled = false;
    }

    async linearSearch(target) {
        const checked = [];

        for (let i = 0; i < this.array.length; i++) {
            this.comparisons++;
            this.updateStats();
            document.getElementById('lsCurrentPosition').textContent = i;

            this.visualizeArray(i, -1, checked);
            this.updateStep(`Checking index ${i}: ${this.array[i]} ${this.array[i] === target ? '==' : '!='} ${target}`);
            await window.Utils.sleep(this.animationSpeed);

            if (this.array[i] === target) {
                this.visualizeArray(-1, i, checked);
                return i;
            }

            checked.push(i);
            this.visualizeArray(-1, -1, checked);
            await window.Utils.sleep(this.animationSpeed / 2);
        }

        document.getElementById('lsCurrentPosition').textContent = '-';
        return -1;
    }

    reset() {
        this.isAnimating = false;
        document.getElementById('lsStartSearch').disabled = false;
        document.getElementById('lsSearchValue').value = '';
        document.getElementById('lsCurrentPosition').textContent = '-';
        this.generateRandomArray();
    }

    updateStep(message) {
        document.getElementById('lsCurrentStep').textContent = message;
    }

    updateStats() {
        document.getElementById('lsArraySizeDisplay').textContent = this.array.length;
        document.getElementById('lsComparisonCount').textContent = this.comparisons;
    }
}

window.LinearSearch = new LinearSearchVisualizer();
