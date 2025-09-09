// The provided course information.
const CourseInfo = {
  id: 451,
  name: "Introduction to JavaScript"
};
//console.log(CourseInfo);

// The provided assignment group.
const AssignmentGroup = {
  id: 12345,
  name: "Fundamentals of JavaScript",
  course_id: 451,
  group_weight: 25,
  assignments: [
    {
      id: 1,
      name: "Declare a Variable",
      due_at: "2023-01-25",
      points_possible: 50
    },
    {
      id: 2,
      name: "Write a Function",
      due_at: "2023-02-27",
      points_possible: 150
    },
    {
      id: 3,
      name: "Code the World",
      due_at: "3156-11-15",
      points_possible: 500
    }
  ]
};

const newAssignment = {
  id: 4,
  name: 'Review Course Material',
  due_at: '2023-03-15',
  'points possible': 25
};
AssignmentGroup.assignments.push(newAssignment);

console.log(AssignmentGroup.assignments);

 const assignmentToUpdate = AssignmentGroup.assignments.find(
  assignment => assignment.id === 1
 );
 if (assignmentToUpdate) {
  assignmentToUpdate['points possible'] = 60;
}

 console.log(AssignmentGroup.assignments[0]);


 let totalPoints = 0;
 AssignmentGroup.assignments.forEach(assignment => {
   totalPoints += assignment['points possible'];
});
console.log(`This assignment group is worth a total of ${totalPoints} possible points.`);


// The provided learner submission data.
const LearnerSubmissions = [
  {
    learner_id: 125,
    assignment_id: 1,
    submission: {
      submitted_at: "2023-01-25",
      score: 47
    }
  },
  {
    learner_id: 125,
    assignment_id: 2,
    submission: {
      submitted_at: "2023-02-12",
      score: 150
    }
  },
  {
    learner_id: 125,
    assignment_id: 3,
    submission: {
      submitted_at: "2023-01-25",
      score: 400
    }
  },
  {
    learner_id: 132,
    assignment_id: 1,
    submission: {
      submitted_at: "2023-01-24",
      score: 39
    }
  },
  {
    learner_id: 132,
    assignment_id: 2,
    submission: {
      submitted_at: "2023-03-07",
      score: 140
    }
  }
];

function getLearnerData(course, ag, submissions) {
        const result = [];
        let arrOfIds = [];

        for(let i = 0; i < submissions.length; i++) {
          const submission = submissions[i];
            let report = {};
            let avg = {};
            report.id = submissions[i]['learner_id'];
            report.avg = submissions[i]['score'];
            report.assignment_id = submissions[i]['assigment_id'];
            
            //console.log(arrOfIds);
            if(arrOfIds.indexOf(submissions[i]['learner_id']) === -1)
            {
                arrOfIds.push(submissions[i]['learner_id']);
                result.push(report);
            }

            console.log(avg = submission);
          };
         
          console.log(result);
}

        

// //function getLearnerData(course, ag, submissions) {
//   // here, we would process this data to achieve the desired result.
//   //const result = [
//     {
//       id: 125,
//       avg: 0.985, // (47 + 150) / (50 + 150)
//       1: 0.94, // 47 / 50
//       2: 1.0 // 150 / 150
//     },
//     {
//       id: 132,
//       avg: 0.82, // (39 + 125) / (50 + 150)
//       1: 0.78, // 39 / 50
//       2: 0.833 // late: (140 - 15) / 150
//     }
//   ];

//   return result;
// }

 const report = getLearnerData(CourseInfo, AssignmentGroup, LearnerSubmissions);

//console.log(result);

