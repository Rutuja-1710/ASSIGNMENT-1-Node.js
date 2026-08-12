// Promise-based Recruitment Evaluation System


// --------------------------------------------------
// 1. Coding Assessment
// --------------------------------------------------

function codingScoreCheck(marks, cutoff) {
    return new Promise((resolve, reject) => {

        setTimeout(() => {

            let total = 0;

            for (let mark of marks) {
                total += mark;
            }

            let average = total / marks.length;

            if (average >= cutoff) {
                resolve(average);
            } else {
                reject("Sorry, you have not cleared the Coding Assessment.");
            }

        }, 2000);
    });
}


// --------------------------------------------------
// 2. Technical Interview
// --------------------------------------------------

function technicalInterviewCheck(marks, cutoff) {
    return new Promise((resolve, reject) => {

        setTimeout(() => {

            let total = 0;

            for (let mark of marks) {
                total += mark;
            }

            let average = total / marks.length;

            if (average >= cutoff) {
                resolve(average);
            } else {
                reject("Sorry, you have not cleared the Technical Interview.");
            }

        }, 2000);
    });
}


// --------------------------------------------------
// 3. Final Selection Review
// --------------------------------------------------

function finalSelectionCheck(codingAverage, technicalAverage, cutoff) {
    return new Promise((resolve, reject) => {

        setTimeout(() => {

            let finalAverage = (codingAverage + technicalAverage) / 2;

            if (finalAverage >= cutoff) {
                resolve(finalAverage);
            } else {
                reject("Sorry, you have not cleared the final selection cutoff.");
            }

        }, 2000);
    });
}


// --------------------------------------------------
// Main Program
// --------------------------------------------------

let codingMarks = [85, 90, 80, 75, 88];
let codingCutoff = 70;

let technicalMarks = [78, 85, 82, 90, 80];
let technicalCutoff = 70;

let finalCutoff = 75;


// Start Coding Assessment
codingScoreCheck(codingMarks, codingCutoff)

    .then((codingAverage) => {

        console.log("Coding Assessment Cleared!");
        console.log("Coding Average:", codingAverage);

        // Start Technical Interview
        return technicalInterviewCheck(
            technicalMarks,
            technicalCutoff
        );
    })

    .then((technicalAverage) => {

        console.log("Technical Interview Cleared!");
        console.log("Technical Average:", technicalAverage);

        // Start Final Selection
        // We need the coding average again, so calculate it here.
        let codingAverage = codingMarks.reduce(
            (sum, mark) => sum + mark, 0
        ) / codingMarks.length;

        return finalSelectionCheck(
            codingAverage,
            technicalAverage,
            finalCutoff
        );
    })

    .then((finalAverage) => {

        console.log("Final Selection Cleared!");
        console.log("Final Average:", finalAverage);
        console.log("Congratulations! You are selected.");

    })

    .catch((error) => {

        console.log("Recruitment Process Failed:");
        console.log(error);

    });