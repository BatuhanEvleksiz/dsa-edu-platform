// ============================================
// Selection Sort Visualization
// ============================================
class SelectionSortVisualizer {
    constructor() {
        this.array = [];
        this.animationSpeed = 500;
        this.isAnimating = false;
        this.comparisons = 0;
        this.swaps = 0;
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
                    <h2 class="module-title">Selection Sort Visualization</h2>
                    <p class="module-description">
                        Selection Sort divides the array into sorted and unsorted regions. It repeatedly finds the minimum
                        element from the unsorted region and places it at the beginning. Simple and intuitive, it performs
                        well on small datasets with O(n²) time complexity in all cases.
                    </p>
                </div>

                <div class="control-panel">
                    <div class="control-row">
                        <div class="input-group">
                            <label>Array Size:</label>
                            <input type="number" id="ssArraySize" value="10" min="5" max="20">
                        </div>
                        <button class="btn btn-secondary" id="ssGenerateArray">Generate New Array</button>
                    </div>

                    <div class="control-row">
                        <button class="btn btn-primary" id="ssStartSort">Start Sort</button>
                        <button class="btn btn-secondary" id="ssPauseSort" disabled>Pause</button>
                        <button class="btn btn-secondary" id="ssResetSort">Reset</button>
                    </div>

                    <div class="speed-control">
                        <div class="speed-label">
                            <span>Animation Speed</span>
                            <span class="speed-value" id="ssSpeedValue">Medium</span>
                        </div>
                        <input type="range" class="speed-slider" id="ssSpeed" min="1" max="100" value="50">
                    </div>
                </div>

                <div class="canvas-container">
                    <div id="ssArrayContainer" class="array-container"></div>
                </div>

                <div class="step-explanation" id="ssStepExplanation">
                    <strong>Step:</strong> <span id="ssCurrentStep">Click 'Start Sort' to begin visualization.</span>
                </div>

                <div class="info-panel">
                    <div class="info-grid">
                        <div class="info-item">
                            <div class="info-label">Array Size</div>
                            <div class="info-value" id="ssArraySizeDisplay">10</div>
                        </div>
                        <div class="info-item">
                            <div class="info-label">Comparisons</div>
                            <div class="info-value" id="ssComparisonCount">0</div>
                        </div>
                        <div class="info-item">
                            <div class="info-label">Swaps</div>
                            <div class="info-value" id="ssSwapCount">0</div>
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
                        <span>Current Minimum</span>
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
        document.getElementById('ssGenerateArray').addEventListener('click', () => this.generateRandomArray());
        document.getElementById('ssStartSort').addEventListener('click', () => this.startSort());
        document.getElementById('ssPauseSort').addEventListener('click', () => this.pauseSort());
        document.getElementById('ssResetSort').addEventListener('click', () => this.reset());
        document.getElementById('ssSpeed').addEventListener('input', (e) => this.updateSpeed(e));
        document.getElementById('ssArraySize').addEventListener('change', () => this.generateRandomArray());
    }

    updateSpeed(e) {
        const value = parseInt(e.target.value);
        this.animationSpeed = window.Utils.calculateSpeed(value);
        
        const speedText = value < 33 ? 'Slow' : value < 66 ? 'Medium' : 'Fast';
        document.getElementById('ssSpeedValue').textContent = speedText;
    }

    generateRandomArray() {
        const size = parseInt(document.getElementById('ssArraySize').value) || 10;
        this.array = window.Utils.generateRandomArray(size, 5, 100);
        this.comparisons = 0;
        this.swaps = 0;
        this.updateStats();
        this.visualizeArray();
        this.updateStep('Array generated. Click "Start Sort" to begin.');
    }

    visualizeArray(current = -1, minIndex = -1, comparing = -1, sorted = []) {
        const container = document.getElementById('ssArrayContainer');
        container.innerHTML = '';

        this.array.forEach((value, index) => {
            const item = document.createElement('div');
            item.className = 'array-item';
            item.textContent = value;
            item.setAttribute('data-index', index);

            if (index === minIndex) {
                item.style.background = 'var(--node-active)';
            } else if (index === comparing) {
                item.classList.add('comparing');
            } else if (sorted.includes(index)) {
                item.classList.add('sorted');
            } else if (index === current) {
                item.style.background = 'var(--accent-secondary)';
            }

            container.appendChild(item);
        });
    }

    async startSort() {
        if (this.isAnimating) return;

        this.isAnimating = true;
        this.isPaused = false;
        document.getElementById('ssStartSort').disabled = true;
        document.getElementById('ssPauseSort').disabled = false;
        this.comparisons = 0;
        this.swaps = 0;

        await this.selectionSort();

        this.isAnimating = false;
        document.getElementById('ssStartSort').disabled = false;
        document.getElementById('ssPauseSort').disabled = true;
        window.Utils.showNotification('Sorting complete!', 'success');
    }

    pauseSort() {
        this.isPaused = !this.isPaused;
        document.getElementById('ssPauseSort').textContent = this.isPaused ? 'Resume' : 'Pause';
    }

    async selectionSort() {
        const n = this.array.length;
        const sorted = [];

        for (let i = 0; i < n - 1; i++) {
            while (this.isPaused) {
                await window.Utils.sleep(100);
            }

            let minIndex = i;
            this.updateStep(`Pass ${i + 1}: Finding minimum element in unsorted region [${i}...${n-1}]`);
            this.visualizeArray(i, minIndex, -1, sorted);
            await window.Utils.sleep(this.animationSpeed);

            for (let j = i + 1; j < n; j++) {
                while (this.isPaused) {
                    await window.Utils.sleep(100);
                }

                this.comparisons++;
                this.updateStats();

                this.visualizeArray(i, minIndex, j, sorted);
                this.updateStep(`Comparing: array[${j}] = ${this.array[j]} with current min = ${this.array[minIndex]}`);
                await window.Utils.sleep(this.animationSpeed);

                if (this.array[j] < this.array[minIndex]) {
                    minIndex = j;
                    this.updateStep(`New minimum found: ${this.array[minIndex]} at index ${minIndex}`);
                    this.visualizeArray(i, minIndex, j, sorted);
                    await window.Utils.sleep(this.animationSpeed);
                }
            }

            if (minIndex !== i) {
                const temp1 = this.array[i];
                const temp2 = this.array[minIndex];
                
                this.updateStep(`Swapping ${temp1} at position ${i} with minimum ${temp2} at position ${minIndex}`);
                [this.array[i], this.array[minIndex]] = [this.array[minIndex], this.array[i]];
                this.swaps++;
                this.updateStats();

                this.visualizeArray(i, minIndex, -1, sorted);
                await window.Utils.sleep(this.animationSpeed);
            } else {
                this.updateStep(`Element ${this.array[i]} at position ${i} is already minimum. No swap needed.`);
                await window.Utils.sleep(this.animationSpeed / 2);
            }

            sorted.push(i);
            this.visualizeArray(-1, -1, -1, sorted);
            this.updateStep(`Position ${i} is now sorted with value ${this.array[i]}`);
            await window.Utils.sleep(this.animationSpeed / 2);
        }

        sorted.push(n - 1);
        this.visualizeArray(-1, -1, -1, sorted);
        this.updateStep('Selection Sort complete! All elements are sorted.');
    }

    reset() {
        this.isPaused = false;
        this.isAnimating = false;
        document.getElementById('ssStartSort').disabled = false;
        document.getElementById('ssPauseSort').disabled = true;
        document.getElementById('ssPauseSort').textContent = 'Pause';
        this.generateRandomArray();
    }

    updateStep(message) {
        document.getElementById('ssCurrentStep').textContent = message;
    }

    updateStats() {
        document.getElementById('ssArraySizeDisplay').textContent = this.array.length;
        document.getElementById('ssComparisonCount').textContent = this.comparisons;
        document.getElementById('ssSwapCount').textContent = this.swaps;
    }
}

window.SelectionSort = new SelectionSortVisualizer();
