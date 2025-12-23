# AI Prompts Used – Canonical Order Service

- Chat gpt5.1 codex  
  Can you please tell me what is exactly required in the assignment, consider me as a newbie and explain to me in simple words.

- Explain Canonical DTO Viewer more clearly.

- Okh now I understand, give me step by step plan of this with full architecture.

- What kind of payload can be provided in webhook orders api?

- Give me different payload to test.

- What I am really thinking is if webhook is receiving the different type of data, still it can be like with different json structure or keys? right?

---

## Backend-specific prompts

- Now follow the steps.

- Firstly I wanna a simple server of express and simple get health api with organised production level structure.

- Install nodemon and add more gitignore.

- Please provide curls of both apis.

- Give the pagination in the orders api.

- Enable cors.

### Instructions : 
- Now there is one thing which I need to tell you, please do this step by step, after 1st step stop and ask for another step.

- Code like a senior developer for production grade project.

- Organised with simple structured Readme file.

- Don’t overdo things for which is not asked.

- If there is any doubt ask before doing.

- Please ensure after every step you commit with meaningful message.

---

## Frontend-specific prompts

- First setup react project with js, add the env and github.

- Create a single-screen React application that fetches data from `GET /orders`  
  `curl --location 'http://localhost:8000/orders'`

- Display a table with the following columns:
  - Order Name  
  - Customer Email  
  - Ship-To Hash (truncated is acceptable)  
  - Number of Line Items  
  - Total Amount

- Add pagination to the orders table.

- Constraints:
  - No authentication UI  
  - No routing  
  - Minimal styling is acceptable


### Instructions : 

- Now there is one thing which I need to tell you, please do this step by step, after 1st step stop and ask for another step.

- Code like a senior developer for production grade project.

- Organised with simple structured Readme file.

- Don’t overdo things for which is not asked.

- If there is any doubt ask before doing.

- Please ensure after every step you commit with meaningful message.


## Example of Manual Correction to AI Output

- Based on the req. that the Ship-To Hash has to be truncated for display, i manually corrected the UI logic to truncate the hash(showing only the first few characters) to improve readability.