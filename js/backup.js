/* A copy of everything in Supabase, used only when Supabase can't be reached.
   Don't edit this by hand. Edit in Supabase, and this file is refreshed for you. */
const BACKUP = {
  "saved": 1798222625158,
  "site_text": [
    {
      "key": "name",
      "value": "Bowale Olufiade"
    },
    {
      "key": "email",
      "value": "olufiadeolabowale@gmail.com"
    },
    {
      "key": "linkedin",
      "value": "https://www.linkedin.com/in/bowale-olufiade"
    },
    {
      "key": "github",
      "value": "https://github.com/bowale-olufiade"
    },
    {
      "key": "resume",
      "value": "assets/resume.pdf"
    },
    {
      "key": "portrait",
      "value": "assets/photo.jpg"
    },
    {
      "key": "scroll_hint",
      "value": "Scroll to come closer. Go ahead, touch the tree."
    },
    {
      "key": "photos_title",
      "value": "Come on in."
    },
    {
      "key": "photos_text",
      "value": "Take a look around."
    },
    {
      "key": "photos_hint",
      "value": "Tap a photo for the story behind it."
    },
    {
      "key": "projects_title",
      "value": "Things I've built"
    },
    {
      "key": "projects_text",
      "value": "Apps, dashboards and a few spreadsheets. Some are still in use."
    },
    {
      "key": "work_title",
      "value": "Where I've worked and led"
    },
    {
      "key": "skills_title",
      "value": "What I work with"
    },
    {
      "key": "schools_title",
      "value": "Where I've studied"
    },
    {
      "key": "research_title",
      "value": "Research"
    },
    {
      "key": "research_text",
      "value": "I've written eight papers. This one went to two conferences."
    },
    {
      "key": "honors_title",
      "value": "Awards"
    },
    {
      "key": "end_title",
      "value": "I would love to connect with you"
    }
  ],
  "portfolio_projects": [
    {
      "id": 1,
      "position": 1,
      "size": "featured",
      "title": "RHA Office Hours Tracker",
      "highlight": "5 to 7 hours of tallying a week, down to 10 minutes.",
      "short_text": "Our board tracked office hours in a spreadsheet. I built a web app where all 11 of us check in with a PIN, and the totals add themselves up.",
      "image": "assets/officehours.jpg",
      "image_alt": "The office hours board, where each exec member taps their name to clock in or out. Teammates' names are blurred.",
      "focus": "50% 0%",
      "link": "https://bowale-olufiade.github.io/RHA-Office-Hours/",
      "link_text": "Open the live app",
      "show": true,
      "project_chapters": [
        {
          "id": 5,
          "body": "I'm on the executive board of UH's Residence Hall Association. The university pays us for our work, so each of us has to put in a certain number of hours every week. We tracked all of it in one spreadsheet.",
          "image": "",
          "heading": "We had hours to hit",
          "position": 1,
          "project_id": 1
        },
        {
          "id": 4,
          "body": "There are 11 of us. Adding up everyone's time took 5 to 7 hours a week, and with hours typed in by hand, it was hard to be sure they were right. I wanted something faster and more accurate.",
          "image": "",
          "heading": "The spreadsheet wasn't cutting it",
          "position": 2,
          "project_id": 1
        },
        {
          "id": 3,
          "body": "Now you find your name, type your PIN, and a timer starts. When you leave, you check out. By the end of the week the totals are already done.",
          "image": "assets/officehours.jpg",
          "heading": "So I built a new system",
          "position": 3,
          "project_id": 1
        },
        {
          "id": 2,
          "body": "Eleven people use the same page, so I had to think about who can change what. The app runs on a PostgreSQL database in Supabase. PINs are never saved as plain text, and the database itself checks every change. When one person checks in, everyone's screen updates.",
          "image": "",
          "heading": "Making it safe to share",
          "position": 4,
          "project_id": 1
        },
        {
          "id": 1,
          "body": "Those 5 to 7 hours are down to about 10 minutes, and the board has logged more than 200 hours with it. You can flip back through past weeks or download everything when you need a report.",
          "image": "",
          "heading": "Where it is now",
          "position": 5,
          "project_id": 1
        }
      ]
    },
    {
      "id": 2,
      "position": 2,
      "size": "large",
      "title": "Residence Hall Maintenance Requests",
      "highlight": "",
      "short_text": "Things break in a dorm all the time, and getting them fixed should be easy. Five of us built a simpler way for students to send in a request and follow it. I worked on the backend and ran our GitHub.",
      "image": "assets/maintenance-app.jpg",
      "image_alt": "The maintenance request form, asking for a student ID, room number and dates",
      "focus": "50% 0%",
      "link": "https://main.d1eklplbtb75ii.amplifyapp.com/",
      "link_text": "Open the live app",
      "show": true,
      "project_chapters": [
        {
          "id": 11,
          "body": "If you've lived on campus, you know. An appliance quits, something stops working, and you have to get somebody to fix it. I live in a dorm, so I've been through it too.",
          "image": "",
          "heading": "Something in the dorm is always breaking",
          "position": 1,
          "project_id": 2
        },
        {
          "id": 10,
          "body": "The way we send in requests now isn't always reliable. So for our capstone in transaction processing, my team took on a problem we knew firsthand. We set out to build a simpler system where students send a request and can see what's happening with it.",
          "image": "assets/maintenance-app.jpg",
          "heading": "We wanted an easier way",
          "position": 2,
          "project_id": 2
        },
        {
          "id": 9,
          "body": "We built it on AWS between August and December 2026, using what we were learning in class. I ran the team's GitHub, so I was the one bringing everybody's code together.",
          "image": "",
          "heading": "Five of us, one semester",
          "position": 3,
          "project_id": 2
        },
        {
          "id": 8,
          "body": "I designed how the pieces fit: what students see, the rules in the middle, and the data underneath. Then I worked on the backend with AWS Lambda and DynamoDB, and wrote the checks that catch mistakes in the form before it's sent.",
          "image": "",
          "heading": "The part I worked on",
          "position": 4,
          "project_id": 2
        },
        {
          "id": 7,
          "body": "We wrote a test plan with 87 cases, and it helped us find 7 bugs. One was hiding in the time zones. The system was turning away perfectly good requests just because they were sent in the evening. We fixed all 7 and tested them again.",
          "image": "",
          "heading": "The bug that came out at night",
          "position": 5,
          "project_id": 2
        },
        {
          "id": 6,
          "body": "The app is live, so go ahead and look around. It's a class project and no one is on the other end, so please use made-up details.",
          "image": "",
          "heading": "Try it yourself",
          "position": 6,
          "project_id": 2
        }
      ]
    },
    {
      "id": 3,
      "position": 3,
      "size": "large",
      "title": "Airbnb Market Analysis",
      "highlight": "",
      "short_text": "If you wanted to start an Airbnb business in Seattle, what would you need to know first? I took 2,800+ listings and built a Tableau dashboard that compares price, weekly revenue and competition.",
      "image": "assets/airbnb-dashboard.jpg",
      "image_alt": "Tableau dashboard with average price per bedroom, a map and bar chart of price by ZIP code, and weekly revenue for 2016.",
      "focus": "50% 50%",
      "link": "",
      "link_text": "",
      "show": true,
      "project_chapters": [
        {
          "id": 17,
          "body": "You want to start an Airbnb business in Seattle. What would you need to know before you put your money in? That was the case I worked through in the summer of 2026.",
          "image": "",
          "heading": "Say you're an investor",
          "position": 1,
          "project_id": 3
        },
        {
          "id": 16,
          "body": "The dataset had everything: locations, property types, bedrooms, prices, reviews. About half of it was nothing I'd ever put in a chart. So before I built anything, I had to understand the data and decide what the investor really needed.",
          "image": "",
          "heading": "Half the data was noise",
          "position": 2,
          "project_id": 3
        },
        {
          "id": 15,
          "body": "Then I hit a wall. When I joined the listings to the calendar, I had about 22 million rows, and Tableau Public stops at 15 million. I narrowed it to one year and dropped the reviews table, since I didn't need it. That got me under the limit.",
          "image": "",
          "heading": "22 million rows, 15 million allowed",
          "position": 3,
          "project_id": 3
        },
        {
          "id": 14,
          "body": "Location came first. ZIP code 98119 averaged about $171, while 98125 was closer to $65. Size matters too. One bedroom averaged about $96, and six bedrooms averaged about $585.",
          "image": "assets/airbnb-dashboard.jpg",
          "heading": "Where, and how big?",
          "position": 4,
          "project_id": 3
        },
        {
          "id": 13,
          "body": "I looked at revenue week by week. It started 2016 at around $1 million, climbed through the spring, and passed $2 million by early summer. If you want to live there part of the year, the start of the year is the time to do it. Rent it out in the summer.",
          "image": "",
          "heading": "When to open the doors",
          "position": 5,
          "project_id": 3
        },
        {
          "id": 12,
          "body": "One-bedroom places cost guests less and brought in the most money overall. But there were 1,811 of them, so you'd have a lot of company. Five-bedroom homes had only 20 listings. So it's a choice between the busiest part of the market and the part with the least competition.",
          "image": "",
          "heading": "What I'd tell the investor",
          "position": 6,
          "project_id": 3
        }
      ]
    },
    {
      "id": 4,
      "position": 4,
      "size": "small",
      "title": "SAiD Institute",
      "highlight": "",
      "short_text": "A nonprofit for Africans in the diaspora needed a way to keep going long term. I led a Bauer team that built them a year-long plan and found 7 funders to go after.",
      "image": "assets/capstone-said-1.jpg",
      "image_alt": "Our Bauer team on a video call with the SAiD Institute",
      "focus": "50% 88%",
      "link": "assets/said-capstone-presentation.pdf",
      "link_text": "See our presentation",
      "show": true,
      "project_chapters": [
        {
          "id": 23,
          "body": "SAiD is a society for Africans in the diaspora, which means people of African descent living outside of Africa. They share African culture, books and traditions, and teach people about them.",
          "image": "assets/capstone-said-1.jpg",
          "heading": "Who SAiD is",
          "position": 1,
          "project_id": 4
        },
        {
          "id": 22,
          "body": "SAiD is a nonprofit, and they needed a way to keep going for the long run. Most of their money came from small, short-term local grants. That's a lot of work for a little funding, and it makes it hard to plan ahead.",
          "image": "",
          "heading": "The problem",
          "position": 2,
          "project_id": 4
        },
        {
          "id": 21,
          "body": "I led our team of six from Bauer in fall 2025, and I worked on how the organization should run. I proposed a cycle of four quarters. Each one has its own mix of workshops, book events, grant deadlines, donor meetings and school partnerships, and the year ends with a gala.",
          "image": "",
          "heading": "My part",
          "position": 3,
          "project_id": 4
        },
        {
          "id": 20,
          "body": "As a team, we researched who could fund them and when to apply. We gave them 7 funders to go after, from the Ford and Mellon foundations to the National Endowment for the Humanities, Houston Endowment and the Texas Commission on the Arts.",
          "image": "",
          "heading": "Finding the money",
          "position": 4,
          "project_id": 4
        },
        {
          "id": 19,
          "body": "SAiD already had about 60,900 people following them on Instagram. We showed them how to use that: put a donate option on the website, sell merch, go live, offer memberships and send donors regular updates.",
          "image": "",
          "heading": "Turning followers into donors",
          "position": 5,
          "project_id": 4
        },
        {
          "id": 18,
          "body": "We pulled it all into one year-long plan and presented it to SAiD's leaders.",
          "image": "assets/capstone-said-2.jpg",
          "heading": "Presenting it",
          "position": 6,
          "project_id": 4
        }
      ]
    },
    {
      "id": 5,
      "position": 5,
      "size": "small",
      "title": "New Orleans capstone",
      "highlight": "",
      "short_text": "11 days with my Honors program, helping neighborhoods still recovering from Hurricane Katrina and getting to know the city.",
      "image": "assets/capstone-neworleans-1.jpg",
      "image_alt": "Our Honors College group in New Orleans",
      "focus": "60% 60%",
      "link": "",
      "link_text": "",
      "show": true,
      "project_chapters": [
        {
          "id": 27,
          "body": "I was selected for this capstone through the Honors program at Lone Star College, which is built around research. In May 2025 we spent 11 days in New Orleans.",
          "image": "assets/capstone-neworleans-1.jpg",
          "heading": "Getting picked",
          "position": 1,
          "project_id": 5
        },
        {
          "id": 26,
          "body": "Some neighborhoods are still recovering from Hurricane Katrina, nearly 20 years later. We worked alongside local groups like the Sankofa Community Development Corporation. Some days that meant gloves on and weeds out.",
          "image": "assets/capstone-neworleans-2.jpg",
          "heading": "Helping out",
          "position": 2,
          "project_id": 5
        },
        {
          "id": 25,
          "body": "You can't understand New Orleans from a textbook. We walked the French Quarter and learned about its architecture, rode a riverboat on the Mississippi, and went out into the swamp. Then we kept going past what was on the schedule and explored more of the city on our own.",
          "image": "assets/neworleans-sign.jpg",
          "heading": "Getting to know the city",
          "position": 3,
          "project_id": 5
        },
        {
          "id": 24,
          "body": "Every evening we sat down as a group, and I helped lead two of those talks. One was on the city's history and culture. The other was on disaster relief and climate change, and what Katrina is still doing to New Orleans all these years later.",
          "image": "",
          "heading": "Talking it through",
          "position": 4,
          "project_id": 5
        }
      ]
    },
    {
      "id": 6,
      "position": 6,
      "size": "small",
      "title": "Calorie Tracker",
      "highlight": "",
      "short_text": "I wanted to gain weight and didn't want to pay for an app. So I built my own.",
      "image": "assets/calorie-tracker.jpg",
      "image_alt": "The calorie tracker's setup screen",
      "focus": "50% 30%",
      "link": "https://bowale-olufiade.github.io/Calorie-Tracker-WebApp/",
      "link_text": "Open the live app",
      "show": true,
      "project_chapters": [
        {
          "id": 29,
          "body": "I was skinny and wanted to gain weight, but I wasn't eating as much as I should, and I wasn't consistent about it. I needed a way to keep track.",
          "image": "",
          "heading": "I built this one for me",
          "position": 1,
          "project_id": 6
        },
        {
          "id": 28,
          "body": "So I made my own. You tell it where you are, where you want to be, how active you are and how fast you want to go. It works out the daily target for you.",
          "image": "assets/calorie-tracker.jpg",
          "heading": "I didn't want to pay for an app",
          "position": 2,
          "project_id": 6
        }
      ]
    },
    {
      "id": 7,
      "position": 7,
      "size": "small",
      "title": "Assignment Tracker",
      "highlight": "",
      "short_text": "The sheet that got me through freshman year. A whole semester of due dates in one place, free to download.",
      "image": "assets/assignment-tracker.jpg",
      "image_alt": "The assignment tracker spreadsheet, color-coded by class",
      "focus": "0% 50%",
      "link": "assets/assignment-tracker-template.xlsx",
      "link_text": "Download the template",
      "show": true,
      "project_chapters": [
        {
          "id": 33,
          "body": "I had just gotten into the Honors program at Lone Star. I was juggling classes, research, assignments, volunteer work and chores at home, while still trying to have a social life. And I wanted good grades, because I always strive for excellence in school.",
          "image": "",
          "heading": "Freshman year was a lot",
          "position": 1,
          "project_id": 7
        },
        {
          "id": 32,
          "body": "A creator on TikTok was sharing tips to help college freshmen stay productive, and one of them was an assignment tracker they'd built. It got me thinking about what mine would look like. So I made my own in Google Sheets.",
          "image": "assets/assignment-tracker.jpg",
          "heading": "Then I found a video",
          "position": 2,
          "project_id": 7
        },
        {
          "id": 31,
          "body": "Every class gets a color. Every assignment gets a due date, a checkbox and the day I turned it in. It helped me plan my work, finish my homework and keep my grades up.",
          "image": "",
          "heading": "Everything in one place",
          "position": 3,
          "project_id": 7
        },
        {
          "id": 30,
          "body": "It worked for me, so I shared the template with my classmates. You can have it too. It comes with a blank sheet, ready for your own semester.",
          "image": "",
          "heading": "Then I passed it on",
          "position": 4,
          "project_id": 7
        }
      ]
    },
    {
      "id": 8,
      "position": 8,
      "size": "small",
      "title": "Event Budget Sheet",
      "highlight": "",
      "short_text": "How I kept track of our dorm's event money. Whatever we don't spend rolls over to the next event.",
      "image": "assets/budget-tracker.jpg",
      "image_alt": "The event budget spreadsheet",
      "focus": "50% 50%",
      "link": "assets/budget-sheet-template.xlsx",
      "link_text": "Download the template",
      "show": true,
      "project_chapters": [
        {
          "id": 36,
          "body": "As Hall Council Administrator, I looked after the budget for our dorm's events and community improvement projects. I also had to report the numbers to our Residence Life Coordinator, so they had to be right.",
          "image": "",
          "heading": "I was in charge of the money",
          "position": 1,
          "project_id": 8
        },
        {
          "id": 35,
          "body": "I built a sheet that shows exactly what we're spending. You add the item, the store, the price and how many, and it tells you what's left for each event.",
          "image": "assets/budget-tracker.jpg",
          "heading": "A better way to see it",
          "position": 2,
          "project_id": 8
        },
        {
          "id": 34,
          "body": "I added a flex balance for that. If we didn't use all the money set aside for one event, what's left rolls over to the next one.",
          "image": "",
          "heading": "What happens to the leftovers?",
          "position": 3,
          "project_id": 8
        }
      ]
    }
  ],
  "story_lines": [
    {
      "id": 1,
      "position": 1,
      "big_line": "Hi, I'm Bowale.",
      "small_line": "Thank you for visiting my portfolio house. This is where you get to see a bit more of me that I couldn't fit on my resume.",
      "show": true
    },
    {
      "id": 2,
      "position": 2,
      "big_line": "I started out wanting to be an accountant.",
      "small_line": "I liked numbers, money, and following where it all goes.\r\nBut I didn't want to do that forever. AI and technology were changing everything. I wanted a career that could grow with them.\r\nMIS turned out to be the perfect fit. I get to stay close to the business and still build the technical side.",
      "show": true
    },
    {
      "id": 3,
      "position": 3,
      "big_line": "I'm looking for analyst work between systems, data and business.",
      "small_line": "I study Management Information Systems at the University of Houston. I have a 3.9 GPA and graduate in December 2027.",
      "show": true
    }
  ],
  "photos": [
    {
      "id": 1,
      "position": 1,
      "title": "My snareline",
      "story": "I've been playing drums since I was 8. This is my snareline with the Guardians Drum and Bugle Corps.",
      "image": "assets/snareline.jpg",
      "shape": "big",
      "focus": "40% 50%",
      "show": true
    },
    {
      "id": 2,
      "position": 2,
      "title": "The New Orleans crew",
      "story": "Everyone from our Honors College trip in May 2025. I helped lead two of our evening talks.",
      "image": "assets/capstone-neworleans-1.jpg",
      "shape": "long",
      "focus": "50% 24%",
      "show": true
    },
    {
      "id": 3,
      "position": 3,
      "title": "Friendsgiving",
      "story": "My friends and me at Friendsgiving.",
      "image": "assets/friendsgiving.jpg",
      "shape": "big",
      "focus": "50% 60%",
      "show": true
    },
    {
      "id": 4,
      "position": 4,
      "title": "On the RHA board",
      "story": "My headshot as Vice President of Administration for UH's Residence Hall Association.",
      "image": "assets/rha-headshot.jpg",
      "shape": "tall",
      "focus": "50% 50%",
      "show": true
    },
    {
      "id": 5,
      "position": 5,
      "title": "Garden work in New Orleans",
      "story": "We worked with community groups in neighborhoods still recovering from Hurricane Katrina.",
      "image": "assets/capstone-neworleans-2.jpg",
      "shape": "tall",
      "focus": "45% 55%",
      "show": true
    },
    {
      "id": 6,
      "position": 6,
      "title": "My SAiD team at Bauer",
      "story": "Fall 2025. I led this team, and we built a year-long plan for the SAiD Institute.",
      "image": "assets/capstone-said-2.jpg",
      "shape": "tall",
      "focus": "50% 100%",
      "show": true
    },
    {
      "id": 7,
      "position": 7,
      "title": "My siblings and me",
      "story": "This is what happens when you put the three of us in front of a camera.",
      "image": "assets/siblings.jpg",
      "shape": "big",
      "focus": "60% 60%",
      "show": true
    },
    {
      "id": 8,
      "position": 8,
      "title": "My girlfriend and me",
      "story": "The two of us, catching the last of the sun.",
      "image": "assets/partner.jpg",
      "shape": "tall",
      "focus": "49% 50%",
      "show": true
    }
  ],
  "work_history": [
    {
      "id": 1,
      "position": 1,
      "dates": "Apr 2026 to now",
      "title": "Vice President of Administration",
      "place": "UH Residence Hall Association",
      "description": "I handle the agendas, rooms, budgets and records behind events serving 9K+ students, and work with 49 hall council members.",
      "show": true
    },
    {
      "id": 2,
      "position": 2,
      "dates": "Jan 2026 to now",
      "title": "Sales Associate",
      "place": "Wazobia Market",
      "description": "100 to 150 transactions a shift, about $10,000 in sales, and zero cash shortages.",
      "show": true
    },
    {
      "id": 3,
      "position": 3,
      "dates": "Sept 2025 to Apr 2026",
      "title": "Hall Council Administrator",
      "place": "UH Residence Hall Association",
      "description": "I kept 30+ meetings and 14+ events running for 1.2K Quad residents.",
      "show": true
    },
    {
      "id": 4,
      "position": 4,
      "dates": "Sept 2023 to May 2025",
      "title": "Honors Lead",
      "place": "Lone Star College-CyFair",
      "description": "I hosted 15+ student workshops and mentored peer apprentices.",
      "show": true
    },
    {
      "id": 5,
      "position": 5,
      "dates": "June 2022 to Mar 2025",
      "title": "Drum Technician",
      "place": "Cypress Park High School",
      "description": "I taught the drumline and got them ready for regional, state and national-level performances.",
      "show": true
    }
  ],
  "skill_groups": [
    {
      "id": 1,
      "position": 1,
      "name": "Languages",
      "items": "SQL, Python, JavaScript, HTML and CSS",
      "show": true
    },
    {
      "id": 2,
      "position": 2,
      "name": "Data",
      "items": "Tableau, Power BI, Excel, data modeling and storytelling",
      "show": true
    },
    {
      "id": 3,
      "position": 3,
      "name": "AI",
      "items": "Claude, Claude Code, Microsoft Copilot",
      "show": true
    },
    {
      "id": 4,
      "position": 4,
      "name": "Tools",
      "items": "AWS, Supabase, GitHub, Microsoft Office",
      "show": true
    }
  ],
  "schools": [
    {
      "id": 1,
      "position": 1,
      "name": "University of Houston",
      "description": "BBA in Management Information Systems. 3.9 GPA, graduating December 2027.",
      "show": true
    },
    {
      "id": 2,
      "position": 2,
      "name": "Lone Star College-CyFair",
      "description": "Associate of Arts in Business Administration with Honors. 3.7 GPA, May 2025.",
      "show": true
    }
  ],
  "papers": [
    {
      "id": 1,
      "position": 1,
      "title": "From the Battlefield to the Stage",
      "description": "How drums went from giving orders in war to making art.",
      "semester": "Fall 2023",
      "file": "assets/drums-battlefield-to-stage-HISTH1302-Fall2023.pdf",
      "show": true
    },
    {
      "id": 2,
      "position": 2,
      "title": "Buddhist and Daoist Philosophies in Journey to the West",
      "description": "",
      "semester": "Spring 2024",
      "file": "assets/journey-to-the-west-buddhist-daoist-ENGLH2332-Spring2024.pdf",
      "show": true
    },
    {
      "id": 3,
      "position": 3,
      "title": "Economic Impact of the COVID-19 Pandemic on Small Businesses",
      "description": "",
      "semester": "Spring 2024",
      "file": "assets/covid-small-business-impact-ECONH2302-Spring2024.pdf",
      "show": true
    },
    {
      "id": 4,
      "position": 4,
      "title": "Bridging the Gap: High School Policies in the U.S. and Finland",
      "description": "",
      "semester": "Spring 2024",
      "file": "assets/bridging-the-gap-us-finland-education-GOVT2332-Spring2024.pdf",
      "show": true
    },
    {
      "id": 5,
      "position": 5,
      "title": "Impact of the Missouri Compromise on Enslaved African Americans",
      "description": "",
      "semester": "Fall 2024",
      "file": "assets/missouri-compromise-enslaved-african-americans-HISTH1301-Fall2024.pdf",
      "show": true
    },
    {
      "id": 6,
      "position": 6,
      "title": "A Lone Star's Loyalty: The Texas Pledge and State Identity",
      "description": "",
      "semester": "Fall 2024",
      "file": "assets/lone-stars-loyalty-texas-pledge-GOVTH2306-Fall2024.pdf",
      "show": true
    },
    {
      "id": 7,
      "position": 7,
      "title": "Realism and Abstraction: Michelangelo's David and the Yoruba's Ere Ibeji",
      "description": "",
      "semester": "Spring 2025",
      "file": "assets/realism-abstraction-david-ere-ibeji-ARTSH1301-Spring2025.pdf",
      "show": true
    },
    {
      "id": 8,
      "position": 8,
      "title": "The Persistence of Superstition",
      "description": "",
      "semester": "Spring 2025",
      "file": "assets/persistence-of-superstition-SPCHH1315-Spring2025.pdf",
      "show": true
    }
  ],
  "honors": [
    {
      "id": 1,
      "position": 1,
      "title": "Dean's List, Fall 2025 and Spring 2026",
      "show": true
    },
    {
      "id": 2,
      "position": 2,
      "title": "UH Transfer Excellence Scholarship",
      "show": true
    },
    {
      "id": 3,
      "position": 3,
      "title": "Jim Brown Political Science Scholar Award",
      "show": true
    },
    {
      "id": 4,
      "position": 4,
      "title": "President's List, Spring 2025",
      "show": true
    },
    {
      "id": 5,
      "position": 5,
      "title": "Honors Chancellor Fellows",
      "show": true
    },
    {
      "id": 6,
      "position": 6,
      "title": "Distinguished Honor Roll, top 10% at Cypress Park High School",
      "show": true
    },
    {
      "id": 7,
      "position": 7,
      "title": "Most Outstanding Percussionist, CyPark Marching Band",
      "show": true
    }
  ]
};
if (typeof module !== "undefined") module.exports = BACKUP;
