let questions = JSON.parse(localStorage.getItem("questions")) || [];
const questionsList = document.getElementById("questionsList");
const rightPane = document.getElementById("rightPane");

function renderQuestions() {
  questionsList.innerHTML = "";
  questions.forEach((q, i) => {
    const div = document.createElement("div");
    div.className = "question-box";
    div.innerHTML = `<h4>${q.subject}</h4><p>${q.question}</p>`;
    div.onclick = () => openQuestion(i);
    questionsList.appendChild(div);
  });
}

document.getElementById("submitQuestion").onclick = () => {
  const subject = document.getElementById("subject").value.trim();
  const question = document.getElementById("question").value.trim();

  if (!subject || !question) {
    alert("Both fields are required!");
    return;
  }

  questions.push({ subject, question, responses: [] });
  localStorage.setItem("questions", JSON.stringify(questions));
  renderQuestions();
  document.getElementById("subject").value = "";
  document.getElementById("question").value = "";
};

function openQuestion(index) {
  const q = questions[index];
  rightPane.innerHTML = `
    <h3>Question</h3>
    <p><strong>${q.subject}</strong><br>${q.question}</p>
    <button id="resolveBtn">Resolve</button>
    <h4>Response</h4>
    <div id="responses"></div>
    <h4>Add Response</h4>
    <input type="text" id="resName" placeholder="Enter Name" required/>
    <textarea id="resComment" placeholder="Enter Comment" required></textarea>
    <button id="submitResponse">Submit</button>
  `;

  const responsesDiv = document.getElementById("responses");
  q.responses.forEach(r => {
    const res = document.createElement("div");
    res.className = "response";
    res.innerHTML = `<strong>${r.name}</strong><br>${r.comment}`;
    responsesDiv.appendChild(res);
  });

  document.getElementById("submitResponse").onclick = () => {
    const name = document.getElementById("resName").value.trim();
    const comment = document.getElementById("resComment").value.trim();
    if (!name || !comment) {
      alert("Both fields are required!");
      return;
    }
    q.responses.push({ name, comment });
    localStorage.setItem("questions", JSON.stringify(questions));
    openQuestion(index); // re-render responses
  };

  document.getElementById("resolveBtn").onclick = () => {
    questions.splice(index, 1);
    localStorage.setItem("questions", JSON.stringify(questions));
    rightPane.innerHTML = `
      <h2>Welcome to Discussion Portal !</h2>
      <p>Enter a subject and question to get started</p>
      <input type="text" id="subject" placeholder="Subject" />
      <textarea id="question" placeholder="Question"></textarea>
      <button id="submitQuestion">Submit</button>
    `;
    renderQuestions();
    document.getElementById("submitQuestion").onclick = () => {
      const subject = document.getElementById("subject").value.trim();
      const question = document.getElementById("question").value.trim();
      if (!subject || !question) {
        alert("Both fields are required!");
        return;
      }
      questions.push({ subject, question, responses: [] });
      localStorage.setItem("questions", JSON.stringify(questions));
      renderQuestions();
    };
  };
}

renderQuestions();
