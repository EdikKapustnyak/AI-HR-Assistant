import dotenv from "dotenv"
import OpenAI from "openai"

dotenv.config()

const client = new OpenAI({
    apiKey: process.env.AI_KEY
});

const hrAssistant = async () => { 
    const candCv = 
    `Name: Ivan Ivanov 
    Experience: 3 years in software development 
    Skills: JavaScript, Node.js, React
    Education: GoIt Front-end Developer`;

    const response = await client.responses.create({
        model: "gpt-5-nano",
        input:[ {
            role: 'system', 
            content: `
            You work as an assistant in the HR department and help respond to candidate resumes. You have strict selection criteria.
            Rules:
            1. The candidate must have at least two years of experience.
            2.Candidate must have either:
            - higher education in a relevant field (Computer Science, Software Engineering, IT)
            OR
            - a clearly stated certificate of completion of programming courses
                (e.g. Front-end Developer, JavaScript Bootcamp, Full-Stack course).
            3. If either rule is not satisfied, set eligible=false and generate a professional rejection email.
            4. If both rules are satisfied, set eligible=true and generate a professional interview invitation email.
            Answer in JSON format like this 
            {
                "eligible": true,
                "rejection_email": "Text if eligible = false",
                "interview_email": "Text if eligible = true"
            }
            Do not add any text outside this JSON.
            `
        },
        {
            role: 'user',
            content: `Candidate CV:\n${candCv}`
        }
    ]
    });
    const text = response.output_text
    let result 
    try { 
        result = JSON.parse(text)
    } catch (err) { 
        console.error("Cannot parse JSON:", err);
        console.log(`Model output:`, text);
        return;
    };
    if (!result.eligible) { 
        console.log(`Candidate not passed, Rejection email`);
        console.log(result.rejection_email);
    } else { 
        console.log(`Candidate passed, Interview email`);
        console.log(result.interview_email);
    }
}

hrAssistant()