// ============================================
// Challenge Mode
// ============================================
class ChallengeMode {
    constructor() {
        this.currentChallenge = null;
        this.score = 0;
        this.timeLimit = 60;
        this.timer = null;
        this.timeRemaining = 0;
        this.askedQuestions = []; // Track asked questions to avoid duplicates
    }

    init() {
        const container = document.getElementById('challengeContainer');
        this.renderChallengeSelector(container);
    }

    renderChallengeSelector(container) {
        container.innerHTML = `
            <div class="visualization-wrapper">
                <div class="module-header">
                    <h2 class="module-title">🏆 Challenge Mode</h2>
                    <p class="module-description">
                        Test your understanding of data structures and algorithms! Choose a challenge below,
                        solve problems under time pressure, and earn points based on your performance.
                        Are you ready to prove your DSA mastery?
                    </p>
                </div>

                <div class="challenge-selector">
                    <div class="challenge-grid">
                        <div class="challenge-card" data-challenge="avl">
                            <div class="challenge-icon">🌳</div>
                            <h3>AVL Tree Challenge</h3>
                            <p>Balance trees and perform operations efficiently</p>
                            <div class="challenge-stats">
                                <span>⏱️ 60 seconds</span>
                                <span>⭐ Up to 100 points</span>
                            </div>
                            <button class="btn btn-primary challenge-btn">Start Challenge</button>
                        </div>

                        <div class="challenge-card" data-challenge="sorting">
                            <div class="challenge-icon">📊</div>
                            <h3>Sorting Challenge</h3>
                            <p>Sort arrays using optimal algorithms</p>
                            <div class="challenge-stats">
                                <span>⏱️ 60 seconds</span>
                                <span>⭐ Up to 100 points</span>
                            </div>
                            <button class="btn btn-primary challenge-btn">Start Challenge</button>
                        </div>

                        <div class="challenge-card" data-challenge="search">
                            <div class="challenge-icon">🔍</div>
                            <h3>Search Challenge</h3>
                            <p>Find elements efficiently in datasets</p>
                            <div class="challenge-stats">
                                <span>⏱️ 60 seconds</span>
                                <span>⭐ Up to 100 points</span>
                            </div>
                            <button class="btn btn-primary challenge-btn">Start Challenge</button>
                        </div>

                        <div class="challenge-card" data-challenge="mixed">
                            <div class="challenge-icon">🎯</div>
                            <h3>Mixed Challenge</h3>
                            <p>Random questions from all topics</p>
                            <div class="challenge-stats">
                                <span>⏱️ 90 seconds</span>
                                <span>⭐ Up to 150 points</span>
                            </div>
                            <button class="btn btn-primary challenge-btn">Start Challenge</button>
                        </div>
                    </div>
                </div>

                <div class="leaderboard-section">
                    <h3>🏅 Your Best Scores</h3>
                    <div class="leaderboard">
                        <div class="score-item">
                            <span>AVL Tree Challenge</span>
                            <span class="score-value" id="avlBestScore">-</span>
                        </div>
                        <div class="score-item">
                            <span>Sorting Challenge</span>
                            <span class="score-value" id="sortingBestScore">-</span>
                        </div>
                        <div class="score-item">
                            <span>Search Challenge</span>
                            <span class="score-value" id="searchBestScore">-</span>
                        </div>
                        <div class="score-item">
                            <span>Mixed Challenge</span>
                            <span class="score-value" id="mixedBestScore">-</span>
                        </div>
                    </div>
                </div>
            </div>
        `;

        // Add styling
        this.addChallengeStyles();

        // Load best scores
        this.loadBestScores();

        // Attach event listeners
        document.querySelectorAll('.challenge-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const card = e.target.closest('.challenge-card');
                const challengeType = card.getAttribute('data-challenge');
                this.startChallenge(challengeType);
            });
        });
    }

    addChallengeStyles() {
        const style = document.createElement('style');
        style.textContent = `
            .challenge-selector {
                margin: 3rem 0;
            }

            .challenge-grid {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
                gap: 2rem;
            }

            .challenge-card {
                background: var(--bg-secondary);
                border: 2px solid var(--border-color);
                border-radius: 16px;
                padding: 2rem;
                text-align: center;
                transition: all 0.3s ease;
                position: relative;
                overflow: hidden;
            }

            .challenge-card::before {
                content: '';
                position: absolute;
                top: 0;
                left: 0;
                right: 0;
                height: 4px;
                background: var(--accent-gradient);
                transform: scaleX(0);
                transition: transform 0.3s ease;
            }

            .challenge-card:hover {
                transform: translateY(-8px);
                box-shadow: var(--shadow-lg);
                border-color: var(--accent-primary);
            }

            .challenge-card:hover::before {
                transform: scaleX(1);
            }

            .challenge-icon {
                font-size: 3rem;
                margin-bottom: 1rem;
            }

            .challenge-card h3 {
                font-size: 1.5rem;
                margin-bottom: 0.5rem;
                color: var(--text-primary);
            }

            .challenge-card p {
                color: var(--text-secondary);
                margin-bottom: 1.5rem;
                min-height: 3em;
            }

            .challenge-stats {
                display: flex;
                justify-content: space-around;
                margin-bottom: 1.5rem;
                padding: 1rem;
                background: var(--bg-tertiary);
                border-radius: 8px;
                font-size: 0.9rem;
                color: var(--text-secondary);
            }

            .challenge-btn {
                width: 100%;
            }

            .leaderboard-section {
                margin-top: 4rem;
                padding: 2rem;
                background: var(--bg-secondary);
                border-radius: 16px;
                border: 1px solid var(--border-color);
            }

            .leaderboard-section h3 {
                text-align: center;
                font-size: 1.8rem;
                margin-bottom: 2rem;
                color: var(--text-primary);
            }

            .leaderboard {
                max-width: 600px;
                margin: 0 auto;
            }

            .score-item {
                display: flex;
                justify-content: space-between;
                align-items: center;
                padding: 1rem;
                margin-bottom: 0.5rem;
                background: var(--bg-tertiary);
                border-radius: 8px;
                border: 1px solid var(--border-color);
            }

            .score-value {
                font-family: var(--font-mono);
                font-size: 1.2rem;
                font-weight: 700;
                color: var(--accent-primary);
            }

            .challenge-active {
                padding: 2rem;
            }

            .timer-bar {
                width: 100%;
                height: 8px;
                background: var(--bg-tertiary);
                border-radius: 4px;
                overflow: hidden;
                margin-bottom: 2rem;
            }

            .timer-fill {
                height: 100%;
                background: var(--accent-gradient);
                transition: width 0.1s linear;
            }

            .question-card {
                background: var(--bg-secondary);
                padding: 2rem;
                border-radius: 12px;
                border: 1px solid var(--border-color);
                margin-bottom: 2rem;
            }

            .question-text {
                font-size: 1.3rem;
                margin-bottom: 2rem;
                color: var(--text-primary);
            }

            .answer-options {
                display: flex;
                flex-direction: column;
                gap: 1rem;
            }

            .answer-btn {
                padding: 1rem;
                text-align: left;
                background: var(--bg-tertiary);
                border: 2px solid var(--border-color);
                border-radius: 8px;
                cursor: pointer;
                transition: all 0.2s ease;
                color: var(--text-primary);
            }

            .answer-btn:hover {
                border-color: var(--accent-primary);
                background: var(--bg-secondary);
            }

            .answer-btn.correct {
                border-color: #10b981;
                background: rgba(16, 185, 129, 0.1);
            }

            .answer-btn.incorrect {
                border-color: #ef4444;
                background: rgba(239, 68, 68, 0.1);
            }

            .score-display {
                text-align: center;
                font-size: 1.5rem;
                margin-bottom: 1rem;
                color: var(--text-secondary);
            }

            .score-display .current-score {
                font-size: 3rem;
                font-weight: 700;
                color: var(--accent-primary);
                display: block;
            }
        `;
        document.head.appendChild(style);
    }

    startChallenge(type) {
        this.currentChallenge = type;
        this.score = 0;
        this.timeRemaining = type === 'mixed' ? 90 : 60;
        this.askedQuestions = []; // Reset asked questions for new challenge
        
        const container = document.getElementById('challengeContainer');
        this.renderChallengeActive(container, type);
        this.startTimer();
        this.loadQuestion();
    }

    renderChallengeActive(container, type) {
        const titles = {
            'avl': 'AVL Tree Challenge',
            'sorting': 'Sorting Challenge',
            'search': 'Search Challenge',
            'mixed': 'Mixed Challenge'
        };

        container.innerHTML = `
            <div class="visualization-wrapper challenge-active">
                <div class="module-header">
                    <h2 class="module-title">${titles[type]}</h2>
                    <div class="score-display">
                        <span>Current Score</span>
                        <span class="current-score" id="currentScore">0</span>
                    </div>
                </div>

                <div class="timer-bar">
                    <div class="timer-fill" id="timerFill" style="width: 100%;"></div>
                </div>

                <div class="question-container" id="questionContainer">
                    <!-- Questions will be loaded here -->
                </div>

                <button class="btn btn-secondary" id="endChallenge" style="margin-top: 2rem;">End Challenge</button>
            </div>
        `;

        document.getElementById('endChallenge').addEventListener('click', () => this.endChallenge());
    }

    startTimer() {
        this.timer = setInterval(() => {
            this.timeRemaining--;
            
            const percentage = (this.timeRemaining / (this.currentChallenge === 'mixed' ? 90 : 60)) * 100;
            document.getElementById('timerFill').style.width = `${percentage}%`;

            if (this.timeRemaining <= 0) {
                this.endChallenge();
            }
        }, 1000);
    }

    loadQuestion() {
        const questions = this.getQuestions(this.currentChallenge);
        
        // Filter out already asked questions
        const availableQuestions = questions.filter((q, index) => 
            !this.askedQuestions.includes(index)
        );
        
        // If all questions asked, reset
        if (availableQuestions.length === 0) {
            this.askedQuestions = [];
            return this.loadQuestion(); // Try again with reset list
        }
        
        // Select random question from available ones
        const randomIndex = Math.floor(Math.random() * availableQuestions.length);
        const question = availableQuestions[randomIndex];
        
        // Find original index and mark as asked
        const originalIndex = questions.indexOf(question);
        this.askedQuestions.push(originalIndex);
        
        const container = document.getElementById('questionContainer');
        container.innerHTML = `
            <div class="question-card">
                <div class="question-text">${question.text}</div>
                <div class="answer-options">
                    ${question.options.map((option, index) => `
                        <button class="answer-btn" data-index="${index}">${option}</button>
                    `).join('')}
                </div>
            </div>
        `;

        // Attach answer listeners
        document.querySelectorAll('.answer-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                this.checkAnswer(parseInt(btn.getAttribute('data-index')), question.correct, btn);
            });
        });
    }

    checkAnswer(selected, correct, btn) {
        const allButtons = document.querySelectorAll('.answer-btn');
        allButtons.forEach(b => b.disabled = true);

        if (selected === correct) {
            btn.classList.add('correct');
            this.score += 10;
            window.Utils.showNotification('Correct! +10 points', 'success');
        } else {
            btn.classList.add('incorrect');
            allButtons[correct].classList.add('correct');
            window.Utils.showNotification('Incorrect!', 'error');
        }

        document.getElementById('currentScore').textContent = this.score;

        setTimeout(() => {
            this.loadQuestion();
        }, 2000);
    }

    endChallenge() {
        clearInterval(this.timer);
        
        // Save best score
        this.saveBestScore(this.currentChallenge, this.score);

        const container = document.getElementById('challengeContainer');
        container.innerHTML = `
            <div class="visualization-wrapper" style="text-align: center; padding: 4rem;">
                <h2 style="font-size: 3rem; margin-bottom: 1rem;">🎉 Challenge Complete!</h2>
                <div class="current-score" style="font-size: 4rem; margin: 2rem 0;">${this.score}</div>
                <p style="font-size: 1.3rem; color: var(--text-secondary); margin-bottom: 3rem;">
                    ${this.getScoreMessage(this.score)}
                </p>
                <button class="btn btn-primary" id="tryAgain" style="margin-right: 1rem;">Try Again</button>
                <button class="btn btn-secondary" id="backToSelector">Back to Challenges</button>
            </div>
        `;

        document.getElementById('tryAgain').addEventListener('click', () => {
            this.startChallenge(this.currentChallenge);
        });

        document.getElementById('backToSelector').addEventListener('click', () => {
            this.init();
        });
    }

    getScoreMessage(score) {
        if (score >= 100) return 'Perfect! You\'re a DSA master! 🏆';
        if (score >= 70) return 'Excellent work! Keep it up! 🌟';
        if (score >= 50) return 'Good job! Practice makes perfect! 💪';
        if (score >= 30) return 'Not bad! Keep learning! 📚';
        return 'Keep practicing! You\'ll get better! 🚀';
    }

    getQuestions(type) {
        const questionBank = {
            avl: [
                {
                    text: 'What is the maximum height difference between subtrees in an AVL tree?',
                    options: ['0', '1', '2', '3'],
                    correct: 1
                },
                {
                    text: 'Which rotation is needed when a node is inserted into the right subtree of the left child?',
                    options: ['Left-Left', 'Right-Right', 'Left-Right', 'Right-Left'],
                    correct: 2
                },
                {
                    text: 'What is the time complexity of searching in an AVL tree?',
                    options: ['O(n)', 'O(log n)', 'O(n²)', 'O(1)'],
                    correct: 1
                },
                {
                    text: 'AVL trees are named after which two inventors?',
                    options: ['Adelson-Velsky and Landis', 'Anderson-Von Neumann and Lewis', 'Aho-Viterbi and Lempel', 'Adelson-Viterbi and Lin'],
                    correct: 0
                },
                {
                    text: 'What rotation fixes a Right-Right imbalance?',
                    options: ['Single right rotation', 'Single left rotation', 'Left-Right rotation', 'Right-Left rotation'],
                    correct: 1
                },
                {
                    text: 'In an AVL tree, balance factor is calculated as:',
                    options: ['right height - left height', 'left height - right height', 'max(left, right)', 'left + right'],
                    correct: 1
                },
                {
                    text: 'What is the worst-case time complexity for insertion in an AVL tree?',
                    options: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'],
                    correct: 1
                },
                {
                    text: 'After inserting a node, how many rotations are needed at most?',
                    options: ['1', '2', '3', 'log n'],
                    correct: 1
                },
                {
                    text: 'AVL trees guarantee which property?',
                    options: ['FIFO order', 'Height balance', 'Color property', 'Perfect balance'],
                    correct: 1
                },
                {
                    text: 'What is the minimum number of nodes in an AVL tree of height h?',
                    options: ['h', '2^h', 'Fibonacci(h+2)', 'h²'],
                    correct: 2
                },
                {
                    text: 'Which is true about AVL tree height with n nodes?',
                    options: ['Always n', 'Always log n', 'O(log n)', 'O(n)'],
                    correct: 2
                },
                {
                    text: 'Double rotation is needed when:',
                    options: ['Left-Left case', 'Right-Right case', 'Left-Right case', 'Never needed'],
                    correct: 2
                },
                {
                    text: 'What happens when balance factor is -2?',
                    options: ['Tree is balanced', 'Right-heavy imbalance', 'Left-heavy imbalance', 'Tree is perfect'],
                    correct: 1
                },
                {
                    text: 'AVL tree deletion time complexity:',
                    options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'],
                    correct: 1
                },
                {
                    text: 'Compared to BST, AVL trees have:',
                    options: ['Worse search time', 'Better worst-case height', 'Simpler implementation', 'No advantages'],
                    correct: 1
                },
                {
                    text: 'Balance factor range in AVL tree:',
                    options: ['[-2, 2]', '[-1, 1]', '[0, 2]', '[-∞, ∞]'],
                    correct: 1
                },
                {
                    text: 'Space complexity of AVL tree with n nodes:',
                    options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'],
                    correct: 2
                },
                {
                    text: 'AVL trees are type of:',
                    options: ['Hash table', 'Self-balancing BST', 'Heap', 'Graph'],
                    correct: 1
                },
                {
                    text: 'After rotation, what must be updated?',
                    options: ['Only values', 'Only pointers', 'Heights and pointers', 'Nothing'],
                    correct: 2
                },
                {
                    text: 'AVL tree with 7 nodes has minimum height:',
                    options: ['2', '3', '4', '7'],
                    correct: 0
                }
            ],
            sorting: [
                {
                    text: 'What is the worst-case time complexity of Bubble Sort?',
                    options: ['O(n)', 'O(n log n)', 'O(n²)', 'O(log n)'],
                    correct: 2
                },
                {
                    text: 'Which sorting algorithm is most efficient for small datasets?',
                    options: ['Merge Sort', 'Quick Sort', 'Insertion Sort', 'Heap Sort'],
                    correct: 2
                },
                {
                    text: 'What is the best-case time complexity of Quick Sort?',
                    options: ['O(n)', 'O(n log n)', 'O(n²)', 'O(log n)'],
                    correct: 1
                },
                {
                    text: 'Merge Sort is an example of which paradigm?',
                    options: ['Greedy', 'Divide and Conquer', 'Dynamic Programming', 'Backtracking'],
                    correct: 1
                },
                {
                    text: 'Which sort is stable by default?',
                    options: ['Quick Sort', 'Heap Sort', 'Merge Sort', 'Selection Sort'],
                    correct: 2
                },
                {
                    text: 'Best-case time complexity of Bubble Sort:',
                    options: ['O(n)', 'O(n log n)', 'O(n²)', 'O(1)'],
                    correct: 0
                },
                {
                    text: 'Quick Sort picks a:',
                    options: ['Median', 'Pivot', 'Minimum', 'Maximum'],
                    correct: 1
                },
                {
                    text: 'Which sort has O(n²) worst case but O(n log n) average?',
                    options: ['Bubble Sort', 'Merge Sort', 'Quick Sort', 'Insertion Sort'],
                    correct: 2
                },
                {
                    text: 'Space complexity of Merge Sort:',
                    options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'],
                    correct: 2
                },
                {
                    text: 'In-place sorting algorithm:',
                    options: ['Merge Sort', 'Counting Sort', 'Quick Sort', 'Radix Sort'],
                    correct: 2
                },
                {
                    text: 'Insertion Sort works like:',
                    options: ['Dividing array', 'Sorting cards in hand', 'Heap building', 'Graph traversal'],
                    correct: 1
                },
                {
                    text: 'Which is NOT comparison-based?',
                    options: ['Quick Sort', 'Merge Sort', 'Counting Sort', 'Insertion Sort'],
                    correct: 2
                },
                {
                    text: 'Bubble Sort makes how many passes maximum?',
                    options: ['n', 'n-1', 'log n', 'n²'],
                    correct: 1
                },
                {
                    text: 'Stable sort maintains:',
                    options: ['Speed', 'Relative order of equal elements', 'Memory usage', 'Comparisons'],
                    correct: 1
                },
                {
                    text: 'Quick Sort worst case occurs when:',
                    options: ['Array is random', 'Array is sorted', 'Array has duplicates', 'Array is reversed'],
                    correct: 1
                },
                {
                    text: 'Merge Sort divides array into:',
                    options: ['Three parts', 'Two halves', 'Four quarters', 'Single elements'],
                    correct: 1
                },
                {
                    text: 'Best sorting for linked lists:',
                    options: ['Quick Sort', 'Bubble Sort', 'Merge Sort', 'Heap Sort'],
                    correct: 2
                },
                {
                    text: 'Selection Sort swaps elements:',
                    options: ['n times', 'n-1 times', 'n² times', 'log n times'],
                    correct: 1
                },
                {
                    text: 'Adaptive sorting algorithm:',
                    options: ['Selection Sort', 'Heap Sort', 'Insertion Sort', 'Merge Sort'],
                    correct: 2
                },
                {
                    text: 'Time to sort nearly sorted array with Insertion:',
                    options: ['O(n²)', 'O(n log n)', 'O(n)', 'O(log n)'],
                    correct: 2
                }
            ],
            search: [
                {
                    text: 'What is the time complexity of Binary Search?',
                    options: ['O(n)', 'O(log n)', 'O(n²)', 'O(1)'],
                    correct: 1
                },
                {
                    text: 'Binary Search requires the array to be:',
                    options: ['Unsorted', 'Sorted', 'Reversed', 'Random'],
                    correct: 1
                },
                {
                    text: 'Linear Search has a time complexity of:',
                    options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'],
                    correct: 2
                },
                {
                    text: 'Best case time for Linear Search:',
                    options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'],
                    correct: 0
                },
                {
                    text: 'Binary Search works by:',
                    options: ['Checking all elements', 'Dividing search space', 'Random selection', 'Sorting first'],
                    correct: 1
                },
                {
                    text: 'Space complexity of Binary Search (iterative):',
                    options: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'],
                    correct: 0
                },
                {
                    text: 'Linear Search advantage over Binary:',
                    options: ['Faster', 'Works on unsorted data', 'Uses less memory', 'More accurate'],
                    correct: 1
                },
                {
                    text: 'Binary Search on array of 1024 elements needs max:',
                    options: ['10 comparisons', '11 comparisons', '1024 comparisons', '512 comparisons'],
                    correct: 0
                },
                {
                    text: 'Interpolation Search is better than Binary when data is:',
                    options: ['Random', 'Uniformly distributed', 'Reversed', 'Unsorted'],
                    correct: 1
                },
                {
                    text: 'Jump Search time complexity:',
                    options: ['O(√n)', 'O(log n)', 'O(n)', 'O(1)'],
                    correct: 0
                },
                {
                    text: 'Which search can work on linked lists efficiently?',
                    options: ['Binary Search', 'Linear Search', 'Jump Search', 'None'],
                    correct: 1
                },
                {
                    text: 'Exponential Search combines:',
                    options: ['Linear and Jump', 'Binary and Linear', 'Jump and Binary', 'Hash and Linear'],
                    correct: 2
                },
                {
                    text: 'Best search for sorted array:',
                    options: ['Linear Search', 'Binary Search', 'Ternary Search', 'Depends on size'],
                    correct: 1
                },
                {
                    text: 'Ternary Search divides array into:',
                    options: ['2 parts', '3 parts', '4 parts', 'n parts'],
                    correct: 1
                },
                {
                    text: 'Fibonacci Search uses:',
                    options: ['Primes', 'Powers of 2', 'Fibonacci numbers', 'Random numbers'],
                    correct: 2
                },
                {
                    text: 'Binary Search space complexity (recursive):',
                    options: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'],
                    correct: 1
                },
                {
                    text: 'Which is fastest for small arrays (<50)?',
                    options: ['Binary Search', 'Linear Search', 'Jump Search', 'About the same'],
                    correct: 3
                },
                {
                    text: 'Sentinel Linear Search reduces:',
                    options: ['Comparisons', 'Space', 'Bounds checking', 'Time complexity'],
                    correct: 2
                },
                {
                    text: 'Binary Search can find:',
                    options: ['Only exact matches', 'Exact and insertion point', 'Only approximate', 'Duplicates only'],
                    correct: 1
                },
                {
                    text: 'Hashing provides search time of:',
                    options: ['O(1) average', 'O(log n)', 'O(n)', 'O(n²)'],
                    correct: 0
                }
            ]
        };

        if (type === 'mixed') {
            return [...questionBank.avl, ...questionBank.sorting, ...questionBank.search];
        }

        return questionBank[type] || questionBank.avl;
    }

    saveBestScore(type, score) {
        const key = `best_${type}`;
        const current = parseInt(localStorage.getItem(key)) || 0;
        
        if (score > current) {
            localStorage.setItem(key, score);
        }
    }

    loadBestScores() {
        const types = ['avl', 'sorting', 'search', 'mixed'];
        types.forEach(type => {
            const score = localStorage.getItem(`best_${type}`) || '-';
            const elementId = `${type}BestScore`;
            const element = document.getElementById(elementId);
            if (element) {
                element.textContent = score !== '-' ? score : '-';
            }
        });
    }
}

// Export for global access
window.ChallengeMode = new ChallengeMode();
