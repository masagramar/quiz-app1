const quizData = [
    {
        question: "プログラミングにおいて、同じような処理を事前に登録しておき、呼び出すだけで使えるようにする仕組みを何と呼びますか？",
        choices: ["「関数」と「メソッド」", "「インデックス」と「スライス」", "「ビット演算」と「論理積」", "「変数」と「代入」"],
        answer: "「関数」と「メソッド」"
    },
    {
        question: "Pythonの print 関数のように、値を戻すこと自体が目的ではなく、出力エリアに結果を書き出すなどの働きをすることを専門用語で何と呼びますか？",
        choices: ["戻り値を持つ", "共通化を解除する", "副作用を持つ", "型変換を行う"],
        answer: "副作用を持つ"
    },
    {
        question: "print(x, y, sep='\\n') というコードにおいて、'\\n' は何を意味していますか？",
        choices: ["改行", "ビット演算の論理積", "空白スペース1文字分", "変数の削除"],
        answer: "改行"
    },
    {
        question: "Pythonの「オプション引数」に関する説明として正しいものはどれですか？",
        choices: ["一度指定すると値を変更することができない", "戻り値がある関数でしか使用できない", "必ずデフォルト値が決まっており、渡さない場合はその値が使われる", "引数の場所は必ず先頭でなければならない"],
        answer: "必ずデフォルト値が決まっており、渡さない場合はその値が使われる"
    },
    {
        question: "次の演算のうち、エラー（TypeError）が発生する可能性が最も高いものはどれですか？ ただし、x=123、y=10.01とします。",
        choices: ["int(y)", "print(x, y, sep='&')", "print(x & y)", "len('123')"],
        answer: "print(x & y)"
    },
    {
        question: "int(10.01) を実行した結果として正しいものはどれですか？",
        choices: ["11", "10", "10.0", "エラーが発生する"],
        answer: "10"
    },
    {
        question: "メソッド呼び出しの構文として、関数呼び出しとの決定的な違いは何ですか？",
        choices: ["引数を括弧で囲む必要がない", "型変換を行うためだけに使用される", "「変数名.メソッド名(引数)」のように操作対象の変数から始まる", "計算結果を返すことができない"],
        answer: "「変数名.メソッド名(引数)」のように操作対象の変数から始まる"
    },
    {
        question: "find メソッドを使用して文字列を検索した際、対象の文字列が見つからなかった場合に返される値は何ですか？",
        choices: ["−1", "0", "False", "エラー（ValueError）"],
        answer: "−1"
    },
    {
        question: "リストの要素数が N 個ある場合、最後の要素を指すインデックスはどのように表されますか？",
        choices: ["N+1", "N−1", "N", "1"],
        answer: "N−1"
    },
    {
        question: "リスト l1=[1, 3, 5, 7, 9] に対して、l1[1:4] というスライス指定を行った場合、取得される値の組み合わせはどれですか？",
        choices: ["[3, 5, 7, 9]", "[1, 3, 5]", "[5, 7, 9]", "[3, 5, 7]"],
        answer: "[3, 5, 7]"
    }
];

let currentQuestionIndex = 0;
let score = 0;

const questionText = document.getElementById('question-text');
const choicesContainer = document.getElementById('choices-container');
const nextBtn = document.getElementById('next-btn');
const feedbackText = document.getElementById('feedback');
const progressBar = document.getElementById('progress-bar');
const questionNumber = document.getElementById('question-number');

function loadQuestion() {
    const currentQuiz = quizData[currentQuestionIndex];
    questionText.innerText = currentQuiz.question;
    choicesContainer.innerHTML = '';
    feedbackText.innerText = '';
    nextBtn.classList.add('hidden');
    
    // 進捗更新
    const progress = ((currentQuestionIndex) / quizData.length) * 100;
    progressBar.style.width = `${progress}%`;
    questionNumber.innerText = `第 ${currentQuestionIndex + 1} 問 / ${quizData.length}`;

    currentQuiz.choices.forEach(choice => {
        const button = document.createElement('button');
        button.innerText = choice;
        button.addEventListener('click', () => selectAnswer(button, choice));
        choicesContainer.appendChild(button);
    });
}

function selectAnswer(selectedButton, choice) {
    const correctAnswer = quizData[currentQuestionIndex].answer;
    const allButtons = choicesContainer.querySelectorAll('button');
    
    // 全ボタンを無効化
    allButtons.forEach(btn => btn.disabled = true);

    if (choice === correctAnswer) {
        selectedButton.classList.add('correct');
        feedbackText.innerText = "正解です！";
        score++;
    } else {
        selectedButton.classList.add('wrong');
        feedbackText.innerText = `不正解（正解：${correctAnswer}）`;
    }
    nextBtn.classList.remove('hidden');
}

nextBtn.addEventListener('click', () => {
    currentQuestionIndex++;
    if (currentQuestionIndex < quizData.length) {
        loadQuestion();
    } else {
        showResults();
    }
});

function showResults() {
    progressBar.style.width = "100%";
    document.getElementById('quiz-content').classList.add('hidden');
    document.getElementById('footer').classList.add('hidden');
    const resultScreen = document.getElementById('result-screen');
    resultScreen.classList.remove('hidden');
    document.getElementById('score-text').innerText = `${quizData.length}問中 ${score}問 正解でした。`;
}

// 最初の問題を表示
loadQuestion();