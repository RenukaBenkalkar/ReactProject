# WiseWander - Group 3 project

## Meet the Team

### Mya Dhaliwal

I'm currently completing the Code First Girls Full Stack degree, under a sponsorship, having recently graduated with first-class honours in Computer Science. I'm interested in software engineering and fintech and enjoy learning new technologies while developing my programming skils.
I am passionate about encouraging more women from underrepresented backgrounds to pursue careers in technology.
I enjoy travelling because I love exploring new places, nature around the world and different cultures. It is exciting to learn about the world and discover new places.

### Andreea Dragos

I am doing the CFG Full Stack Degree on the education pathway, sponsored by Code First Girls. I have always had an interest in coding, mostly having experiene with back-end. Having background in design / architecture, I want to develop my full-stack knowledge now, developing apps that users love to interact with and which helps users on a day-to-day basis. I really enjoy skiing, as I have a big love for snow, mountains and good food after a long skiing day.

### Helen Hollins

I'm completing the CFG Full Stack Degree on the education pathway, sponsored by Code First Girls. I have no coding experience but wanted to learn to code as my day job is in policy development, data privacy and the regulation of tech companies. I also just love the challenge of learning something new! In my spare time I like to travel, swim, read and spend time with family, friends and my foster cats!

### Radha Kawley

Hi everyone! 😊 I’m happy to be part of the CFG Full Stack Degree programme. I have a background in software engineering and am now taking the opportunity to refresh my skills and learn new technologies as I work towards returning to the tech industry after a career break.
I’ve also completed my Scrum Master certification, and I’m looking forward to building on what I’ve learned and gaining more practical experience.
I’m looking forward to learning from each other, sharing ideas. It’s lovely to be part of this journey with you all!

### Safiya R-Myers

Hi all, I'm currently completing the CFG Full Stack Degree programme. I've been studying web and software development on and off for the past few years and have also achieved my Professional Scrum Master I (PSM I) certification.
I've discovered that I definitely prefer being a servant leader to being a developer! However, I want to understand the technical side of software development better so I can support and collaborate more effectively with development teams, which is one of my main reasons for pursuing the CFG Degree.

Outside of studying, I enjoy being creative, reading, watching films and anime, and, of course, good food!

### Renuka Benkalkar

I am doing CFG Full Stack degree on the education pathway. I have a background in software development, and after taking a career break,I'm now excited to get back into tech industry and refresh my technical skills. Before joining CFG, I did AWS bootcamp from Generation UK. Yesterday I passed AWS cloud exam(CLF-CO2). I am looking forward to strengthen my knowledge of both front-end and back-end development. I love gardening and feel happy to stay close to nature. I like traveling and exploring new places.



## Project description and what problem it solves 
Our team designed and developed WiseWander, a full-stack travel planning and budget tracking application to help users plan and manage their holiday finances more effectively. Planning a trip can make it challenging to manage expenses such as accommodation, transport, food and activities while staying within a budget. Our application aims to simplify this process by helping users organise their expenses and plan activities around their budget.

## Setup instructions & dependencies/requirements list

After you have cloned the repo:
- Copy the .env.example to create your own .env file - add:
      1. Your dbeaver/database software password after password=
      2. The API key shared with you after TICKETMASTER_API_KEY=
- Open terminal in root folder and run `npm install` to install required packages (this includes Nodemon, Vite, Typescript, React, Tailwind etc)
- Change directory to backed `cd backend` and run `npm install` to install required packages for the backend (this includes Express, Mysql2, etc).
- Run the database.sql file to set up the database

## How to run the application

Once set up, run the application as follows:
- In the root folder, run `npm run dev`
- Change directory to backed `cd backend` and run `node server.js`

The application should now be running!

As the application currently links interactions to trips to carry over trip data into budgets, etc, you must start by following the below steps:
- From the home page, click login in the Navbar.
- At the bottom of the login form, there is a link to Register - click this.
- Fill in your (fake!) details and submit - you should get a popup to say this was successful. Click login under the Create Account button to return to the login screen.
- Login and this will return you to the home page.
- As you do not yet have a trip assigned to you, you should create a trip by clicking either on the big button on the home page or using the nav bar.
- Once you have completed your trip details, make sure to confirm your location or you will not be able to proceed.
- You can then choose to look for activities or go to your budget. Whichever you choose is fine, you will be able to choose the other option later on.
- From there you should be able to navigate between the budget and activities information freely, provided you are logged in and have an associated trip.

To run our test files:

- Run `npm test` in the root folder

## Team member contributions

### Team member: Mya Dhaliwal

#### Frontend development contributions:

- Developed the budget tracker page, including expense forms, input validation, spending calculations, remaining budget & expenses.
- Built the sign-in frontend with basic email & required-field validation
- Added navigation from budget tracker to activity search while preserving the trip ID
- Created the initial skeleton pages & basic navigation for the application

#### Backend development & integration:

- Created the MySQL expense table & linked it to trips table using foreign key
- Developed GET & POST API endpoints to save & retrieve expenses
- Connected the budget tracker frontend to the backend API and mySQL database
- Connected the expenses backend routes to the existing login system, ensuring expenses are associated with the logged-in user and checking that trips belong to them
- Updated budget tracker to work with the trip IDs & resolved routing & typescript issues during integration

#### Testing:

- Configured typescript support for Jest
- Developed budget tracker tests using Jest & react testing library
- Updated tests following trip planner & session integration
- Tested creating a trip, adding expenses and checking that the saved expenses remained after refreshing the page. Also tested the navigation between budget tracker and activity search once teammate and I added those buttons on each of our pages

#### Project planning, design & documentation:

- Created GitHub repo & set up the initial project, including typescript configuration & .gitignore
- Proposed original budget travel planner concept & suggested the applications core features & pages
- Contributed to the MoSCoW prioritisation, feature planning & team coordination
- Designed the budget tracker wireframe and created the presentation templates
- Worked on the background section and part of the implementation & execution section in the report
- Regularly communicated progress, updates and project issues with the team through Slack and attended our team meetings
- Took a proactive role with coordinating team efforts, following up daily on tasks and progress, encouraging communication and collaboration and suggesting deadlines and priorities to help keep the project on task
- Used GitHub branches, commits and pull requests to manage contributions and collaborate as the suggested approach
- Wrote the project description for README.md
- Background section 
- Refined the team member contributions section of the report based on information provided by teammates
- Reviewed and changed parts of the conclusion section

### Team member: Helen Hollins

#### Frontend development contribution:
- Created series of reusable components for Events/Attractions search page (some in unused folder), PageTitle and PageWrapper are in use in the App.
- Created location confirmation component - including modal to show location options for user to select. Calls backend for information and renders information received.
- Created footer component.
- Final amendments to Events/Attractions page to add image not found, display error messages where no trip ID, tell user where to get more information.
- Added navigation between trip planner > activity search > budget tracker to pass trip id in URL and send requests to backend to fetch trip information.
  
#### Backend development & integration:
- Created backend for location confirmation component, including calling external API for information through a GET request and passing information back to frontend.
- Created endpoint to call backend for trip information as used in budget tracker and activity search.
- Supported teammate on the implementation of the Ticketmaster API - including adding country code to API call as received from location conformation component.

#### Testing:
- Created jest tests for location confirmation component.
- Manually tested location confirmation component, Ticketmaster API integration, data flow through the application, error messages, API calls in Postman.
  
#### Project planning, design & documentation:
- Contributed to the MoSCoW prioritisation, task breakdown, feature planning & team coordination
- Designed wireframe option for events/activities page.
- Set up report structure and worked on the design and architecture section of the report and presentation slides.
- Regularly communicated progress, updates, technical issues with team through Slack and attended team meetings.
- Used GitHub branches, commits and pull request to manage contributions and collaborate as the suggested approach
- Attended smaller meetings with teammate to talk through technical issues and pair on solutions.
- 

### Team member: Andreea Dragos

#### Frontend development contribution:

- Researched colour themes for the front-end and researched home pages from competitors.
- Set up Home Page wireframe using Figma.
- Developed the Home Page and Navbar component, the navigation between pages, and login/logout features.
- Shared login state between pages.
- Added a shared trip-selection state in App, using props and the React Router matchPath to keep consistent
  navigation across Navbar links and Home cards.
- Added no-trip message to Budget Tracker.

#### Backend development & integration:

- Connected front-end login/logout to backend API endpoints for authentication (login validation) and session handling.
- Created session based authentication using session cookies to remember the logged in user.
- Set up an example .env file. and added the .env file to .gitignore.
- Installed 'Prettier' formatting dependency for the whole project.

#### Testing:

- Researched front-end testing. Installed and configured React Testing Library.
- Wrote front-end tests for Home Page, Navbar and Login Page covering page rendeering, navigation links and login behaviour.
- Researched back-end testing. Installed and configured Jest and Supertest.
- Wrote back-end tests for login endpoint using Jest and Supertest covering succesful and unsuccesful login requests.

#### Project planning, design & documentation:

- Contributed to MoSCoW planning and splitting tasks between front-end and back-end work.
- Regularily attended meetings and took notes to share with the team, messaged progress and updates on Slack.
- Regularly updated Jira board, contributed to task development, setting up meeting dates. 
- Reviewed Pull Requests and helped resolve merge conflicts.
- Contributed to the Implementation and Execution part of the report.
- Contributed to the Challenges & how we resolved them part of the Presentation Slides.
- Used GitHub, branches, commits and pull requests to contribute to the application, and periodically reviewed team pull requests and merge conflicts. 


### Team Member: Radha Kawley

#### Frontend Development

- Developed and worked on React components for Events, Attractions and Venues.
- Created and improved reusable Event Card components.
- Worked on displaying events, attractions and venues on the Activity Search page.
- Contributed to connecting frontend components with backend data.

#### Backend Development
- Created API routes in server.js to retrieve events, attractions and venue information.
- Worked on saving selected activities to a trip in the database.
- Created the Activities table in the database to store activities linked to users' trips.
- Contributed to integrating API data with the database.

#### Design (Figma)

- joinned meeting for the overall Figma design and page layouts.
- Worked on designing Event Cards and deciding how events, attractions and venues should be displayed.
- Discussed component layouts and navigation to maintain a consistent user interface.

#### Testing and Debugging
- Tested frontend components and API functionality amd with PostMan.
- Identified and worked on fixing errors during development.
- Checked that selected activities could be saved to the trip database.

#### Project Planning and Teamwork
- Attended regular team meetings and participated in discussions.
- Collaborated with team members to divide tasks, discuss progress and agree on improvements.
- Used GitHub to manage and share project code with team members.
- Created and worked on feature branches to develop individual components separately.
- Used Git commands to commit and push code changes.
- Worked with the main branch and merged changes to keep the project updated.
- Collaborated with team member to manage code changes and avoid conflicts.
- checked Jira to manage and track assigned tasks.
- Used GitHub for code sharing, version control and collaboration.

#### Documentation
- Contributed to project documentation and recorded development activities.
- Helped document the application features and future improvements.

### Team member: Safiya R-Myers

Frontend development contributions:

- Developed the Trip Planner page using React, TypeScript and Tailwind CSS.
- Built the trip details form with destination, travel dates and budget inputs.
- Used React state to display a live trip summary as users enter their details.
- Created a responsive layout with the form and trip summary displayed side by side on larger screens.
- Added required-field validation and an error message for missing trip details.
- Integrated Helen’s location confirmation component to receive the selected destination and country code.
- Added a separate “Track your Budget” button and the initial budget handoff to Budget Tracker, while keeping the budget editable on that page.

Backend development & integration:

- Worked on the MySQL trips table, including trip details, budget and its relationship with the users table.
- Developed the initial POST endpoint for saving trips, including required-field checks, parameterised SQL and returning the generated trip ID.
- Updated the trips table and initial saving endpoint to support guest trips during development.

Testing:

- Wrote and ran an initial Trip Planner navigation test using Jest and React Testing Library.
- Used mocks to simulate choosing a location and record navigation without calling the location API.
- Tested the trip-saving endpoint in Postman and checked the saved records in MySQL using DBeaver.
- Added SQL queries to inspect saved trip details.

Project planning, design & documentation:

- Contributed to discussions about navigation, accessibility and the application’s core features.
- Researched colour palettes and contributed early design ideas.
- Worked on the report introduction and documenting the Trip Planner contribution.
- Used Git branches, commits and pull requests to share work with the team.

### Team Member: Renuka Benkalkar

#### Frontend Development Contributions:
- Research colour themes for front-end development.
- Build Sign-in page Fullname, email and password using React Hook Form.
- Connected frontend data to backend.

#### BackEnd Development
- Created database travel for the Wise Wonder Application.
- Created table user with fields Fullname, email and password.
- Set up backend folder and installed all the dependency. 
- Created server.js file for the backend. 
- Developed POST-API endpoint to save user data to database.

#### Testing
- Tested frontend components
- Tested Post-API endpoint with Post Man.
- checked user datails are stored correctly  in database.
- Tested input validation and error handling to prevent invalid and incomplete information from being submitted.

#### Project Planning, Design and Documentation
- Attended regularly team meetings and participated in discussion.
- Checked Jira to manage and track assigned tasks.
- Contributed to project documentation and reports.
- Used Github branches, commit and pull request to manage and contribute with the team.
