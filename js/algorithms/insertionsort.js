// ============================================
// Insertion Sort Visualization
// ============================================
class InsertionSortVisualizer {
    constructor() {
        this.array = [];
        this.animationSpeed = 500;
        this.isAnimating = false;
        this.comparisons = 0;
        this.shifts = 0;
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
                    <h2 class="module-title">Insertion Sort Visualization</h2>
                    <p class="module-description">
                        Insertion Sort builds the final sorted array one item at a time by inserting each element into its
                        proper position. Similar to sorting playing cards in your hands, it's simple, intuitive, and efficient
                        for small datasets or nearly sorted arrays with O(n²) worst-case complexity.
                    </p>
                </div>

                <div class="control-panel">
                    <div class="control-row">
                        <div class="input-group">
                            <label>Array Size:</label>
                            <input type="number" id="isArraySize" value="10" min="5" max="20">
                        </div>
                        <button class="btn btn-secondary" id="isGenerateArray">Generate New Array</button>
                    </div>

                    <div class="control-row">
                        <button class="btn btn-primary" id="isStartSort">Start Sort</button>
                        <button class="btn btn-secondary" id="isPauseSort" disabled>Pause</button>
                        <button class="btn btn-secondary" id="isResetSort">Reset</button>
                    </div>

                    <div class="speed-control">
                        <div class="speed-label">
                            <span>Animation Speed</span>
                            <span class="speed-value" id="isSpeedValue">Medium</span>
                        </div>
                        <input type="range" class="speed-slider" id="isSpeed" min="1" max="100" value="50">
                    </div>
                </div>

                <div class="canvas-container">
                    <div id="isArrayContainer" class="array-container"></div>
                </div>

                <div class="step-explanation" id="isStepExplanation">
                    <strong>Step:</strong> <span id="isCurrentStep">Click 'Start Sort' to begin visualization.</span>
                </div>

                <div class="info-panel">
                    <div class="info-grid">
                        <div class="info-item">
                            <div class="info-label">Array Size</div>
                            <div class="info-value" id="isArraySizeDisplay">10</div>
                        </div>
                        <div class="info-item">
                            <div class="info-label">Comparisons</div>
                            <div class="info-value" id="isComparisonCount">0</div>
                        </div>
                        <div class="info-item">
                            <div class="info-label">Shifts</div>
                            <div class="info-value" id="isShiftCount">0</div>
                        </div>
                        <div class="info-item">
                            <div class="info-label">Time Complexity</div>
                            <div class="info-value" style="font-size: 1.2rem;">O(n²)</div>
                        </div>
                    </div>
                </div>

                <div class="legend">
                    <div class="legend-item">
                        <div class="legend-color" style="background: var(--node-default);"></div>
                        <span>Unsorted</span>
                    </div>
                    <div class="legend-item">
                        <div class="legend-color" style="background: var(--node-active);"></div>
                        <span>Current Key</span>
                    </div>
                    <div class="legend-item">
                        <div class="legend-color" style="background: var(--node-compare);"></div>
                        <span>Comparing</span>
                    </div>
                    <div class="legend-item">
                        <div class="legend-color" style="background: var(--node-visited);"></div>
                        <span>Sorted</span>
                    </div>
                </div>
            </div>
        `;
    }

    attachEventListeners() {
        document.getElementById('isGenerateArray').addEventListener('click', () => this.generateRandomArray());
        document.getElementById('isStartSort').addEventListener('click', () => this.startSort());
        document.getElementById('isPauseSort').addEventListener('click', () => this.pauseSort());
        document.getElementById('isResetSort').addEventListener('click', () => this.reset());
        document.getElementById('isSpeed').addEventListener('input', (e) => this.updateSpeed(e));
        document.getElementById('isArraySize').addEventListener('change', () => this.generateRandomArray());
    }

    updateSpeed(e) {
        const value = parseInt(e.target.value);
        this.animationSpeed = window.Utils.calculateSpeed(value);
        
        const speedText = value < 33 ? 'Slow' : value < 66 ? 'Medium' : 'Fast';
        document.getElementById('isSpeedValue').textContent = speedText;
    }

    generateRandomArray() {
        const size = parseInt(document.getElementById('isArraySize').value) || 10;
        this.array = window.Utils.generateRandomArray(size, 5, 100);
        this.comparisons = 0;
        this.shifts = 0;
        this.updateStats();
        this.visualizeArray();
        this.updateStep('Array generated. Click "Start Sort" to begin.');
    }

    visualizeArray(current = -1, comparing = -1, sorted = []) {
        const container = document.getElementById('isArrayContainer');
        container.innerHTML = '';

        this.array.forEach((value, index) => {
            const item = document.createElement('div');
            item.className = 'array-item';
            item.textContent = value;
            item.setAttribute('data-index', index);

            if (index === current) {
                item.style.background = 'var(--node-active)';
            } else if (index === comparing) {
                item.classList.add('comparing');
            } else if (sorted.includes(index)) {
                item.classList.add('sorted');
            }

            container.appendChild(item);
        });
    }

    async startSort() {
        if (this.isAnimating) return;

        this.isAnimating = true;
        this.isPaused = false;
        document.getElementById('isStartSort').disabled = true;
        document.getElementById('isPauseSort').disabled = false;
        this.comparisons = 0;
        this.shifts = 0;

        await this.insertionSort();

        this.isAnimating = false;
        document.getElementById('isStartSort').disabled = false;
        document.getElementById('isPauseSort').disabled = true;
        window.Utils.showNotification('Sorting complete!', 'success');
    }

    pauseSort() {
        this.isPaused = !this.isPaused;
        document.getElementById('isPauseSort').textContent = this.isPaused ? 'Resume' : 'Pause';
    }

    async insertionSort() {
        const n = this.array.length;
        const sorted = [0];

        for (let i = 1; i < n; i++) {
            while (this.isPaused) {
                await window.Utils.sleep(100);
            }

            const key = this.array[i];
            this.updateStep(`Selected key: ${key} at index ${i}`);
            this.visualizeArray(i, -1, sorted);
            await window.Utils.sleep(this.animationSpeed);

            let j = i - 1;

            while (j >= 0) {
                while (this.isPaused) {
                    await window.Utils.sleep(100);
                }

                this.comparisons++;
                this.updateStats();

                this.visualizeArray(i, j, sorted);
                this.updateStep(`Comparing key ${key} with ${this.array[j]}`);
                await window.Utils.sleep(this.animationSpeed);

                if (this.array[j] > key) {
                    this.array[j + 1] = this.array[j];
                    this.shifts++;
                    this.updateStats();

                    this.updateStep(`Shifting ${this.array[j]} to the right`);
                    this.visualizeArray(i, j, sorted);
                    await window.Utils.sleep(this.animationSpeed);

                    j--;
                } else {
                    break;
                }
            }

            this.array[j + 1] = key;
            this.updateStep(`Inserted ${key} at position ${j + 1}`);
            sorted.push(i);
            this.visualizeArray(-1, -1, sorted);
            await window.Utils.sleep(this.animationSpeed);
        }

        this.visualizeArray(-1, -1, sorted);
        this.updateStep('Insertion Sort complete! All elements are sorted.');
    }

    reset() {
        this.isPaused = false;
        this.isAnimating = false;
        document.getElementById('isStartSort').disabled = false;
        document.getElementById('isPauseSort').disabled = true;
        document.getElementById('isPauseSort').textContent = 'Pause';
        this.generateRandomArray();
    }

    updateStep(message) {
        document.getElementById('isCurrentStep').textContent = message;
    }

    updateStats() {
        document.getElementById('isArraySizeDisplay').textContent = this.array.length;
        document.getElementById('isComparisonCount').textContent = this.comparisons;
        document.getElementById('isShiftCount').textContent = this.shifts;
    }
}

window.InsertionSort = new InsertionSortVisualizer();
