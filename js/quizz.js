const questions = [
    {
        question: "Quel langage est principalement utilisé pour le développement web côté client ?",
        options: ["Python", "JavaScript", "C#", "SQL"],
        answer: 1
    },
    {
        question: "Quel est le rôle de HTML ?",
        options: ["Styliser la page", "Structurer la page", "Ajouter de l'interactivité", "Gérer la base de données"],
        answer: 1
    },
    {
        question: "Quel framework est utilisé pour le développement frontend ?",
        options: ["React", "Spring Boot", "Laravel", "Django"],
        answer: 0
    },
    {
        question: "Quel SGBD est open source ?",
        options: ["Oracle", "SQL Server", "PostgreSQL", "Access"],
        answer: 2
    },
    {
        question: "Quel langage est typiquement utilisé pour le machine learning ?",
        options: ["C", "Python", "HTML", "CSS"],
        answer: 1
    },
    {
        question: "Quel outil permet de versionner le code source ?",
        options: ["Git", "Excel", "PowerPoint", "Word"],
        answer: 0
    },
    {
        question: "Quel est le rôle de CSS ?",
        options: ["Structurer la page", "Styliser la page", "Gérer la base de données", "Ajouter des images"],
        answer: 1
    },
    {
        question: "Quel langage est compilé ?",
        options: ["JavaScript", "Python", "Java", "PHP"],
        answer: 2
    },
    {
        question: "Quel environnement est utilisé pour le développement en C# ?",
        options: ["Eclipse", "Visual Studio", "PyCharm", "NetBeans"],
        answer: 1
    },
    {
        question: "Quel est le rôle de Scrum ?",
        options: ["Gestion de projet agile", "Langage de programmation", "Framework web", "Base de données"],
        answer: 0
    },
    {
        question: "Quelle balise HTML pour un paragraphe ?",
        options: ["div", "section", "p", "span"],
        answer: 2
    },
    {
        question: "Quel langage n'est pas orienté objet ?",
        options: ["Java", "Python", "HTML", "C#"],
        answer: 2
    }
];

function renderQuiz() {
    const questionsDiv = document.getElementById('questions');
    questionsDiv.innerHTML = '';
    questions.forEach((q, idx) => {
        const qDiv = document.createElement('div');
        qDiv.className = 'quiz-question';
        qDiv.innerHTML = `<p><strong>Q${idx+1}:</strong> ${q.question}</p>` +
            q.options.map((opt, i) =>
                `<label><input type="radio" name="q${idx}" value="${i}"> ${opt} <span class="feedback"></span></label>`
            ).join('');
        questionsDiv.appendChild(qDiv);
    });
}

document.addEventListener('DOMContentLoaded', function() {
    renderQuiz();

    document.getElementById('quizForm').addEventListener('submit', function(e) {
        e.preventDefault();
        let score = 0;

        questions.forEach((q, idx) => {
            const radios = document.getElementsByName(`q${idx}`);
            let selected = -1;

            radios.forEach(r => {
                if(r.checked) selected = parseInt(r.value);
                r.disabled = true; // bloque la sélection
            });

            radios.forEach(r => {
                const label = r.parentElement;
                const feedback = label.querySelector('.feedback');

                if(parseInt(r.value) === q.answer){
                    label.style.color = "green";
                    label.style.fontWeight = "bold";
                    feedback.textContent = " ✔️";
                }

                if(r.checked && parseInt(r.value) !== q.answer){
                    label.style.color = "red";
                    label.style.fontWeight = "bold";
                    feedback.textContent = " ❌";
                }
            });

            if(selected === q.answer) score++;
        });

        document.getElementById('score').textContent = `Score : ${score} / ${questions.length}`;
    });
});
