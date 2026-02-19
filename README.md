# 🧠 Quiz App - Online Quiz Application

A fully functional web-based quiz application built with HTML, CSS, and JavaScript. Features dynamic question loading, scoring, answer review, and results tracking using localStorage.

## 🎯 Objectives

✅ **Answer Multiple-Choice Questions** - Select from 4 options per question  
✅ **Navigate Between Questions** - Move forward and backward through the quiz  
✅ **Get Final Score** - View comprehensive results and performance metrics  
✅ **View Answer Review** - See all questions with correct and incorrect answers  
✅ **Score Persistence** - Save scores using browser localStorage  
✅ **Immediate Feedback** - Get instant feedback on each answer  
✅ **Progress Tracking** - Visual progress bar and question counter  
✅ **Download Results** - Export quiz results as a text file  

## 🛠️ Technologies Used

- **HTML** - Structure and markup
- **CSS** - Styling and responsive design
- **JavaScript** - Quiz logic, scoring, and interactivity
- **LocalStorage** - Data persistence for scores

## ⚙️ How the Project Works

### 1️⃣ Store Questions in Array

Questions are stored as objects inside an array:

```javascript
const quizData = [
  {
    question: "What is JavaScript?",
    a: "Programming Language",
    b: "Database",
    c: "Operating System",
    d: "Browser",
    correct: "a"
  }
];
```

Each question object contains:
- **question**: The question text
- **a, b, c, d**: The four option texts
- **correct**: The letter of the correct option

### 2️⃣ Display Questions

Load question dynamically:

```javascript
function loadQuestion() {
    const question = quizData[currentQuestion];
    questionElement.textContent = question.question;
    
    // Display all options
    optionsContainer.innerHTML = `
        <label><input type="radio" value="a"> ${question.a}</label>
        <label><input type="radio" value="b"> ${question.b}</label>
        // ... etc
    `;
}
```

### 3️⃣ Check Answer

When user submits an answer:

```javascript
function submitAnswer() {
    const userAnswer = selectedRadio.value;
    const correctAnswer = quizData[currentQuestion].correct;
    
    // Check if correct
    if (userAnswer === correctAnswer) {
        score++;
        showFeedback('Correct!');
    } else {
        showFeedback('Incorrect!');
    }
}
```

### 4️⃣ Show Final Score

After all questions are answered:

```javascript
function showResults() {
    const accuracy = Math.round((score / quizData.length) * 100);
    resultsScreen.innerHTML = `
        <h2>You scored ${score}/${quizData.length}</h2>
        <p>Accuracy: ${accuracy}%</p>
    `;
}
```

## 📁 File Structure

```
quiz-app/
├── index.html          # HTML markup with quiz screens
├── styles.css          # CSS styling and responsive design
├── script.js           # JavaScript quiz logic and functionality
└── README.md           # Project documentation
```

## 🚀 How to Use

### Starting a Quiz
1. Open `index.html` in your browser
2. Click **"Start Quiz"** on the welcome screen
3. Read the quiz information and instructions

### Answering Questions
1. **Read** the question carefully
2. **Select** one of the four answer options
3. Click **"Submit Answer"** to check your response
4. View **instant feedback** (correct or incorrect)
5. Click **"Next Question"** to continue

### Navigation
- **Next Button**: Move to the next question
- **Previous Button**: Go back to review previous questions
  - Disabled on first question
  - Shows saved answers if returning to answered question

### Viewing Results
After answering all 10 questions:
1. **Final Score** displayed in large circle
2. **Performance Breakdown** showing:
   - Number of correct answers
   - Number of incorrect answers
   - Accuracy percentage
3. **Answer Review** showing all questions with:
   - Your answer (in red if wrong)
   - Correct answer (in green if wrong)

### Actions
- **Retake Quiz**: Start over from the beginning
- **Download Results**: Export results as a text file

## 💡 Features in Detail

### Three Screen Views

#### Start Screen
```
┌─────────────────────────┐
│  Welcome to Quiz Master │
│  10 Questions           │
│  No Time Limit          │
│  Multiple Choice        │
│  [Start Quiz Button]    │
└─────────────────────────┘
```

#### Quiz Screen
```
┌─────────────────────────┐
│ Progress: [======>  ] 30%│
│ Question 3 of 10        │
├─────────────────────────┤
│ What is JavaScript?     │
│ ○ Option A              │
│ ● Option B (Selected)   │
│ ○ Option C              │
│ ○ Option D              │
│ [Previous] [Submit]     │
└─────────────────────────┘
```

#### Results Screen
```
┌─────────────────────────┐
│        Score: 8/10      │
│      Accuracy: 80%      │
├─────────────────────────┤
│ Correct: 8              │
│ Incorrect: 2            │
├─────────────────────────┤
│ Answer Review:          │
│ Q1: Your Answer...      │
│ Correct Answer...       │
│ [Retake] [Download]     │
└─────────────────────────┘
```

### Immediate Feedback
- ✅ **Correct Answer**: Green background, checkmark icon
- ❌ **Incorrect Answer**: Red background, X icon
- Shows correct answer if user is wrong

### Progress Tracking
- Visual progress bar at top of quiz
- Question counter: "Question X of 10"
- Current score display: "Score: X"

### Result Analysis
- **Accuracy Percentage**: How well you performed
- **Performance Messages**:
  - 90%+ : "Outstanding! You have mastered this topic!"
  - 70-89% : "Great Job! You did an excellent job!"
  - 50-69% : "Good Effort! You can do better. Try again!"
  - Below 50% : "Keep Trying! Review the material and attempt again."

### Answer Review
- Displays all questions in quiz
- Shows your answer for each question
- Shows correct answer (if you were wrong)
- Color-coded: Green for correct, Red for incorrect

## 📊 Score Storage (LocalStorage)

Quiz results are automatically saved:

```javascript
{
    "score": 8,
    "total": 10,
    "accuracy": 80,
    "date": "2/15/2026, 10:30 AM"
}
```

Retrieve all quiz results:
```javascript
const allResults = JSON.parse(localStorage.getItem('quizResults'));
```

## 🎨 Design Features

- **Color Scheme**:
  - Primary: Indigo (#6366f1)
  - Success: Green (#10b981)
  - Danger: Red (#ef4444)
  - Warning: Orange (#f59e0b)

- **Animations**: Smooth transitions and fade effects
- **Icons**: Font Awesome icons for visual appeal
- **Responsive**: Works on all device sizes

## 📱 Responsive Breakpoints

- **Desktop** (900px+): Full layout with all features
- **Tablet** (480px - 899px): Adjusted columns and sizing
- **Mobile** (< 480px): Single column, optimized for touch

## 🔒 Security Features

- ✅ Input validation (checks if answer selected)
- ✅ Type checking for user answers
- ✅ Safe data storage in localStorage
- ✅ Confirmation for destructive actions

## 📝 Code Highlights

### Question Data Structure
```javascript
const quizData = [
    {
        question: "What is JavaScript?",
        a: "Programming Language",
        b: "Database",
        c: "Operating System",
        d: "Browser",
        correct: "a"
    }
    // ... more questions
];
```

### Load Question
```javascript
function loadQuestion() {
    const question = quizData[currentQuestion];
    
    // Update progress
    const progress = ((currentQuestion + 1) / quizData.length) * 100;
    progressFill.style.width = progress + '%';
    
    // Display question and options
    questionElement.textContent = question.question;
    // ... display options
}
```

### Submit Answer
```javascript
function submitAnswer() {
    const userAnswer = selectedRadio.value;
    const correctAnswer = quizData[currentQuestion].correct;
    
    if (userAnswer === correctAnswer) {
        score++;
        feedbackMessage.textContent = '✓ Correct!';
    } else {
        feedbackMessage.textContent = '✗ Incorrect!';
    }
    
    // Disable options and show correct answer
    disableAllOptions();
}
```

### Calculate Results
```javascript
function showResults() {
    const correctCount = score;
    const incorrectCount = quizData.length - score;
    const accuracy = Math.round((score / quizData.length) * 100);
    
    // Display breakdown
    document.getElementById('correctCount').textContent = correctCount;
    document.getElementById('incorrectCount').textContent = incorrectCount;
    document.getElementById('accuracy').textContent = accuracy + '%';
}
```

## 🎓 Learning Outcomes

This project teaches:
- ✅ Working with JavaScript arrays and objects
- ✅ DOM manipulation and event handling
- ✅ Conditional logic and scoring
- ✅ Dynamic content rendering
- ✅ CSS styling and animations
- ✅ Responsive web design
- ✅ localStorage API for data persistence
- ✅ File download functionality
- ✅ State management

## 🧪 Quiz Questions (10 Questions)

1. What is JavaScript?
2. Which HTML element is used for unordered lists?
3. What does CSS stand for?
4. Which is NOT a JavaScript data type?
5. What does HTML stand for?
6. Which method adds elements to arrays?
7. How to create functions in JavaScript?
8. Correct CSS comment syntax?
9. What does 'this' refer to?
10. What stores multiple values in one variable?

You can easily add more questions by extending the `quizData` array!

## 🚀 Customization

### Add More Questions
```javascript
const quizData = [
    // ... existing questions
    {
        question: "Your new question?",
        a: "Option A",
        b: "Option B",
        c: "Option C",
        d: "Option D",
        correct: "a"
    }
];
```

### Change Number of Options
Modify the HTML and JavaScript to support different numbers of options.

### Customize Colors
Edit CSS variables in `styles.css`:
```css
:root {
    --primary-color: #6366f1;
    --success-color: #10b981;
    --danger-color: #ef4444;
}
```

## 📞 Troubleshooting

### Quiz not starting
- Check browser console for errors (F12)
- Ensure all files are in correct folder
- Try clearing cache (Ctrl+Shift+Delete)

### Answers not saving
- Verify localStorage is enabled in browser
- Check browser storage quota
- Try clearing old quiz data

### Download not working
- Check browser security settings
- Ensure JavaScript is enabled
- Try a different browser

## 💻 Browser Compatibility

- ✅ Chrome/Chromium (all versions)
- ✅ Firefox (all versions)
- ✅ Safari (all versions)
- ✅ Edge (all versions)
- ✅ Mobile browsers

## 🐛 Known Issues

None currently! Please report any bugs you find.

## 📚 Resources

- [MDN - JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
- [MDN - localStorage](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage)
- [CSS Tricks](https://css-tricks.com/)

## 🎉 Future Enhancements

- ⏱️ Timer for each question
- 🎯 Different difficulty levels
- 🏆 Leaderboard with score history
- 📊 Analytics and charts
- 🎨 Multiple quiz themes
- 🌙 Dark mode
- 👥 Multiplayer quiz
- 🔊 Audio feedback
- 📱 Mobile app version

---

**Perfect for learning:**
- Web development fundamentals
- JavaScript programming
- Quiz/testing logic
- Data persistence
- UI/UX design

**Start taking the quiz now! 🚀**

**Happy learning! 🎓**
