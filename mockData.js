const mockData = {
    categories: [
        {
            id: 'class',
            title: '수업 (Class)',
            icon: '📚',
            description: 'Expressions for understanding lectures and asking questions.'
        },
        {
            id: 'assignment',
            title: '과제 (Assignments)',
            icon: '📝',
            description: 'Expressions for discussing assignments, deadlines, and group work.'
        },
        {
            id: 'conversation',
            title: '교수님/친구 대화 (Conversations)',
            icon: '💬',
            description: 'Expressions for daily campus life and talking with professors.'
        },
        {
            id: 'lms',
            title: 'LMS 사용 (Using LMS)',
            icon: '💻',
            description: 'Expressions for navigating the university learning management system.'
        }
    ],
    expressions: {
        class: [
            { id: 'c1', korean: '질문 있습니다.', english: 'I have a question.' },
            { id: 'c2', korean: '이해가 잘 안 됩니다. 다시 설명해 주실 수 있나요?', english: 'I don\'t quite understand. Could you explain it again?' },
            { id: 'c3', korean: '이 부분은 시험에 나오나요?', english: 'Will this part be on the exam?' },
            { id: 'c4', korean: '진도가 너무 빠릅니다.', english: 'The pace is too fast.' },
            { id: 'c5', korean: '오늘 수업 자료는 어디에 올려주시나요?', english: 'Where will you upload today\'s class materials?' }
        ],
        assignment: [
            { id: 'a1', korean: '과제 제출 기한이 언제까지인가요?', english: 'When is the deadline for the assignment?' },
            { id: 'a2', korean: '분량은 어느 정도 해야 하나요?', english: 'How long should the assignment be?' },
            { id: 'a3', korean: '조별 과제 주제를 정해야 합니다.', english: 'We need to decide on a topic for the group project.' },
            { id: 'a4', korean: '제가 자료 조사를 맡을게요.', english: 'I will be in charge of the research.' },
            { id: 'a5', korean: '이 부분을 조금 더 수정하는 게 좋을 것 같아요.', english: 'I think it would be better to revise this part a bit.' }
        ],
        lms: [
            { id: 'l1', title: '1단계: 학교 통합 시스템 로그인', description: 'Log in to the university portal using your student ID.', image: './Images/image_1.png' },
            { id: 'l2', title: '2단계: 로그인 하기', description: 'Log in to the LMS system.', image: './Images/image_2.png' },
            { id: 'l3', title: '3단계: To-Do List 할 일 확인하기', description: 'Check your pending tasks and assignments on the To-Do List.', image: './Images/image_3.png' },
            { id: 'l4', title: '4단계: 나의 강의실 확인하기', description: 'Check your registered courses in your classroom.', image: './Images/image_5.png' },
            { id: 'l5', title: '5단계: 공지사항 확인하기', description: 'Check important announcements for your courses.', image: './Images/image_6.png' },
            { id: 'l6', title: '6단계: 강의수강하기', description: 'Watch the lecture videos for your courses.', image: './Images/image_7.png' },
            { id: 'l7', title: '7단계: 주차 확인하고 과제 제출하기', description: 'Check the weekly schedule and submit your assignments.', image: './Images/image_8.png' }
        ],
        conversation: [
            { id: 'cv1', korean: '교수님, 면담 가능하신 시간이 언제이신가요?', english: 'Professor, when are you available for a meeting?' },
            { id: 'cv2', korean: '성적 확인 후 질문이 있어서 연락드렸습니다.', english: 'I contacted you because I have a question after checking my grade.' },
            { id: 'cv3', korean: '다음 수업 강의실이 어디인가요?', english: 'Where is the classroom for the next class?' },
            { id: 'cv4', korean: '오늘 학식 메뉴가 뭔가요?', english: 'What\'s on the menu at the cafeteria today?' },
            { id: 'cv5', korean: '도서관은 어떻게 가나요?', english: 'How do I get to the library?' }
        ]
    },
    quizzes: {
        class: [
            {
                question: 'How do you say "I have a question." in Korean?',
                options: ['이해가 잘 안 됩니다.', '질문 있습니다.', '진도가 너무 빠릅니다.'],
                answer: 1 // index of the correct option
            },
            {
                question: 'What does "다시 설명해 주실 수 있나요?" mean?',
                options: ['When is the exam?', 'Could you explain it again?', 'Where is the classroom?'],
                answer: 1
            }
        ],
        assignment: [
            {
                question: 'How do you say "When is the deadline for the assignment?" in Korean?',
                options: ['과제 제출 기한이 언제까지인가요?', '분량은 어느 정도 해야 하나요?', '조별 과제 주제를 정해야 합니다.'],
                answer: 0
            }
        ],
        conversation: [
             {
                question: 'What does "도서관은 어떻게 가나요?" mean?',
                options: ['How do I get to the library?', 'When are you available for a meeting?', 'What is on the menu?'],
                answer: 0
            }
        ]
    },
    chatScenarios: {
        class: {
            title: "🤖 AI와 수업 상황 연습하기",
            steps: [
                {
                    bot: "안녕! 오늘은 수업 중에 교수님께 질문하는 방법을 연습해볼 거야. 만약 교수님의 설명이 너무 빨라서 이해가 안 될 때, 뭐라고 말하면 좋을까?",
                    expected: "이해가 잘 안 됩니다. 다시 설명해 주실 수 있나요?",
                    next: "step2"
                },
                {
                    id: "step2",
                    bot: "아주 좋아! 공손하고 완벽한 표현이야. 그럼 교수님이 '어떤 부분이 이해가 안 가나요?' 라고 물어보셨어. 시험에 나오는지 궁금하다면?",
                    expected: "이 부분은 시험에 나오나요?",
                    next: "end_success"
                }
            ],
            end_success: "훌륭해! 상황에 맞는 표현을 아주 잘 골랐어. (대화 연습 완료 🎉)",
            end_fail: "음... 그 표현은 이 상황에 약간 어색한 것 같아. 정답은 '{expected}' 였어. 다시 한 번 입력해봐!"
        },
        assignment: {
            title: "🤖 AI와 과제 상황 연습하기",
            steps: [
                {
                    bot: "이번엔 조별 과제 상황이야. 팀원들과 모였을 때, 가장 먼저 해야 할 말이 뭘까?",
                    expected: "조별 과제 주제를 정해야 합니다.",
                    next: "step2"
                },
                {
                    id: "step2",
                    bot: "맞아! 주제를 먼저 정해야지. 그럼 역할을 나눌 때, 네가 자료 조사를 하고 싶다면 어떻게 말할래?",
                    expected: "제가 자료 조사를 맡을게요.",
                    next: "step3"
                },
                {
                    id: "step3",
                    bot: "좋아! 팀원들이 아주 든든해하겠어. 마지막으로, 분량이 궁금하다면 조교님께 어떻게 물어볼까?",
                    expected: "분량은 어느 정도 해야 하나요?",
                    next: "end_success"
                }
            ],
            end_success: "완벽해! 조별 과제도 문제없겠다! (대화 연습 완료 🎉)",
            end_fail: "지금 상황과는 맞지 않는 표현인 것 같아. 가장 자연스러운 표현은 '{expected}' 야. 다시 한 번 입력해봐!"
        },
        conversation: {
            title: "🤖 AI와 일상 대화 연습하기",
            steps: [
                {
                    bot: "안녕! 캠퍼스에서 교수님이나 친구와 대화하는 상황을 연습해보자. 성적이 나오고 나서 궁금한 점이 생겨 교수님께 이메일을 쓸 때, 뭐라고 시작할까?",
                    expected: "성적 확인 후 질문이 있어서 연락드렸습니다.",
                    next: "step2"
                },
                {
                    id: "step2",
                    bot: "아주 자연스러워! 그럼 이어서, 교수님을 직접 찾아뵙고 싶다면 어떻게 말할까?",
                    expected: "교수님, 면담 가능하신 시간이 언제이신가요?",
                    next: "step3"
                },
                {
                    id: "step3",
                    bot: "정확해! 공손하게 면담을 요청했어. 이제 교수님 방을 나와서 점심을 먹으려는데, 친구에게 학식 메뉴를 물어보려면?",
                    expected: "오늘 학식 메뉴가 뭔가요?",
                    next: "end_success"
                }
            ],
            end_success: "최고야! 이제 캠퍼스 생활이 훨씬 편해질 거야! (대화 연습 완료 🎉)",
            end_fail: "앗, 그 상황에서는 다른 표현이 더 좋을 것 같아. 정답은 '{expected}' 였어. 다시 한 번 입력해봐!"
        }
    }
};
