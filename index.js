function generateMarksheet() {
    var name = document.getElementById("studentName").value;
    var roll = document.getElementById("rollNo").value;
    
    var subjects = ["eng", "math", "sci", "urdu", "comp"];
    var subjectNames = ["English", "Math", "Science", "Urdu", "Computer"];
    var marks = [];
    var total = 0;
    
    // Validation
    if (name === "" || roll === "") {
        alert("Please enter Name and Roll Number");
        return;
    }
    
    // Loop se marks lena
    for (var i = 0; i < subjects.length; i++) {
        var mark = document.getElementById(subjects[i]).value;
        
        if (mark === "" || mark < 0 || mark > 100) {
            alert("Please enter valid marks 0-100 for all subjects");
            return;
        }
        
        marks[i] = Number(mark);
        total = total + marks[i];
    }
    
    // Percentage nikalna
    var percentage = total / 5;
    
    // Grade decide karna
    var grade = "";
    var gradeClass = "";
    
    if (percentage >= 80) {
        grade = "A+ Grade 🌟 Excellent!";
        gradeClass = "grade-A";
    } else if (percentage >= 70) {
        grade = "A Grade 🎯 Very Good!";
        gradeClass = "grade-A";
    } else if (percentage >= 60) {
        grade = "B Grade 👍 Good";
        gradeClass = "grade-B";
    } else if (percentage >= 50) {
        grade = "C Grade 📝 Pass";
        gradeClass = "grade-C";
    } else {
        grade = "F Grade ❌ Fail";
        gradeClass = "grade-F";
    }
    
    // Result display karna
    var resultHTML = `
        <table class="result-table">
            <tr><th colspan="2">Student: ${name} | Roll No: ${roll}</th></tr>
    `;
    
    for (var i = 0; i < subjects.length; i++) {
        resultHTML += `
            <tr>
                <td>${subjectNames[i]}</td>
                <td>${marks[i]} / 100</td>
            </tr>
        `;
    }
    
    resultHTML += `
            <tr class="total-row">
                <td>Total Marks</td>
                <td>${total} / 500</td>
            </tr>
            <tr class="total-row">
                <td>Percentage</td>
                <td>${percentage.toFixed(2)}%</td>
            </tr>
        </table>
        <div class="grade ${gradeClass}">${grade}</div>
    `;
    
    var resultDiv = document.getElementById("result");
    resultDiv.innerHTML = resultHTML;
    resultDiv.classList.add("show");
}

function clearAll() {
    var fields = ["studentName", "rollNo", "eng", "math", "sci", "urdu", "comp"];
    
    for (var i = 0; i < fields.length; i++) {
        document.getElementById(fields[i]).value = "";
    }
    
    var resultDiv = document.getElementById("result");
    resultDiv.innerHTML = "";
    resultDiv.classList.remove("show");
}