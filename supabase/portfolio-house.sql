-- =====================================================================
-- PORTFOLIO HOUSE: the tables behind the new site
-- Run this once in Supabase: SQL Editor, New query, paste, Run.
--
-- It is safe:
--   * It only ADDS new tables. Your old ones are not touched, so the
--     current live site keeps working until you switch over.
--   * It only fills a table when that table is empty, so running it twice
--     never overwrites something you've edited.
-- =====================================================================

-- ---------- 1. Tables ----------

-- One row per piece of text: headings, links, your email
create table if not exists public.site_text (
  key         text primary key,
  value       text not null default '',
  what_it_is  text
);

-- The words people see while they scroll toward the house
create table if not exists public.story_lines (
  id        bigint generated always as identity primary key,
  position  int  not null default 0,          -- the order they appear in
  big_line   text not null,
  small_line text,                             -- press Enter for a second paragraph
  show      boolean not null default true     -- untick to hide it from the site
);

-- The photo wall
create table if not exists public.photos (
  id        bigint generated always as identity primary key,
  position  int  not null default 0,          -- the order they appear in
  title     text not null,
  story     text,                              -- shown when someone taps the photo
  image     text not null,                     -- a link, or assets/file.jpg
  shape     text not null default 'tall' check (shape in ('tall', 'wide', 'long', 'big')),
  focus     text default '50% 50%',            -- which part to keep in view: left-right, top-bottom
  show      boolean not null default true     -- untick to hide it from the site
);

-- Projects: the short version on the page
create table if not exists public.portfolio_projects (
  id        bigint generated always as identity primary key,
  position  int  not null default 0,          -- the order they appear in
  size       text not null default 'small' check (size in ('featured', 'large', 'small')),
  title      text not null unique,
  highlight  text,
  short_text text,
  image      text,
  image_alt  text,                             -- describes the picture for screen readers
  focus      text default '50% 50%',
  link       text,
  link_text  text,
  show      boolean not null default true     -- untick to hide it from the site
);

-- Projects: the longer story, one row per chapter.
-- project_id is a FOREIGN KEY: it points at the project the chapter belongs to.
create table if not exists public.project_chapters (
  id          bigint generated always as identity primary key,
  project_id  bigint not null references public.portfolio_projects (id) on delete cascade,
  position    int  not null default 0,
  heading     text not null,
  body        text,
  image       text
);
create index if not exists project_chapters_project_id on public.project_chapters (project_id);

create table if not exists public.work_history (
  id        bigint generated always as identity primary key,
  position  int  not null default 0,          -- the order they appear in
  dates       text,
  title       text not null,
  place       text,
  description text,
  show      boolean not null default true     -- untick to hide it from the site
);

create table if not exists public.skill_groups (
  id        bigint generated always as identity primary key,
  position  int  not null default 0,          -- the order they appear in
  name      text not null,
  items     text,
  show      boolean not null default true     -- untick to hide it from the site
);

create table if not exists public.schools (
  id        bigint generated always as identity primary key,
  position  int  not null default 0,          -- the order they appear in
  name        text not null,
  description text,
  show      boolean not null default true     -- untick to hide it from the site
);

create table if not exists public.papers (
  id        bigint generated always as identity primary key,
  position  int  not null default 0,          -- the order they appear in
  title       text not null,                   -- position 1 is the featured paper
  description text,
  semester    text,
  file        text,
  show      boolean not null default true     -- untick to hide it from the site
);

create table if not exists public.honors (
  id        bigint generated always as identity primary key,
  position  int  not null default 0,          -- the order they appear in
  title     text not null,
  show      boolean not null default true     -- untick to hide it from the site
);


-- ---------- 2. Security: visitors can read, only you can edit ----------
alter table public.site_text enable row level security;
alter table public.story_lines enable row level security;
alter table public.photos enable row level security;
alter table public.portfolio_projects enable row level security;
alter table public.project_chapters enable row level security;
alter table public.work_history enable row level security;
alter table public.skill_groups enable row level security;
alter table public.schools enable row level security;
alter table public.papers enable row level security;
alter table public.honors enable row level security;

drop policy if exists "Visitors can read" on public.site_text;
create policy "Visitors can read" on public.site_text for select using (true);
drop policy if exists "Visitors can read" on public.story_lines;
create policy "Visitors can read" on public.story_lines for select using (show);
drop policy if exists "Visitors can read" on public.photos;
create policy "Visitors can read" on public.photos for select using (show);
drop policy if exists "Visitors can read" on public.portfolio_projects;
create policy "Visitors can read" on public.portfolio_projects for select using (show);
drop policy if exists "Visitors can read" on public.project_chapters;
create policy "Visitors can read" on public.project_chapters for select using (exists (select 1 from public.portfolio_projects p where p.id = project_id and p.show));
drop policy if exists "Visitors can read" on public.work_history;
create policy "Visitors can read" on public.work_history for select using (show);
drop policy if exists "Visitors can read" on public.skill_groups;
create policy "Visitors can read" on public.skill_groups for select using (show);
drop policy if exists "Visitors can read" on public.schools;
create policy "Visitors can read" on public.schools for select using (show);
drop policy if exists "Visitors can read" on public.papers;
create policy "Visitors can read" on public.papers for select using (show);
drop policy if exists "Visitors can read" on public.honors;
create policy "Visitors can read" on public.honors for select using (show);

grant select on public.site_text, public.story_lines, public.photos, public.portfolio_projects, public.project_chapters, public.work_history, public.skill_groups, public.schools, public.papers, public.honors to anon, authenticated;

-- ---------- 3. A public folder for your photos ----------
-- In Supabase: Storage, portfolio, Upload. Then copy the file's URL into photos.image
do $$ begin
  if to_regclass('storage.buckets') is not null then
    insert into storage.buckets (id, name, public) values ('portfolio', 'portfolio', true) on conflict (id) do nothing;
  end if;
end $$;

-- ---------- 4. Starting content (only if a table is empty) ----------
insert into public.site_text (key, value, what_it_is)
select * from (values
  ('name', 'Bowale Olufiade', 'Your name, top left'),
  ('email', 'olufiadeolabowale@gmail.com', 'Contact email'),
  ('linkedin', 'https://www.linkedin.com/in/bowale-olufiade', 'LinkedIn link'),
  ('github', 'https://github.com/bowale-olufiade', 'GitHub link'),
  ('resume', 'assets/resume.pdf', 'Résumé file'),
  ('portrait', 'assets/photo.jpg', 'The photo in the top window'),
  ('photos_title', 'Come on in.', 'Photo wall heading'),
  ('photos_text', 'Take a look around.', 'Photo wall small line'),
  ('photos_hint', 'Tap a photo for the story behind it.', 'Photo wall hint'),
  ('projects_title', 'Things I''ve built', 'Projects heading'),
  ('projects_text', 'Apps, dashboards and a few spreadsheets. Some are still in use.', 'Projects small line'),
  ('work_title', 'Where I''ve worked and led', 'Experience heading'),
  ('skills_title', 'What I work with', 'Skills heading'),
  ('schools_title', 'Where I''ve studied', 'School heading'),
  ('research_title', 'Research', 'Research heading'),
  ('research_text', 'I''ve written eight papers. This one went to two conferences.', 'Research small line'),
  ('honors_title', 'Awards', 'Awards heading'),
  ('end_title', 'I would love to connect with you', 'Heading at the very end')
) as v (key, value, what_it_is)
where not exists (select 1 from public.site_text);

insert into public.story_lines (position, big_line, small_line)
select * from (values
  (1, 'Hi, I''m Bowale.', 'Thank you for visiting my portfolio house. This is where you get to see a bit more of me that I couldn''t fit on my resume.'),
  (2, 'I started out wanting to be an accountant.', 'I liked numbers, money, and following where it all goes.
But I didn''t want to do that forever. AI and technology were changing everything. I wanted a career that could grow with them.
MIS turned out to be the perfect fit. I get to stay close to the business and still build the technical side.'),
  (3, 'I''m looking for analyst work between systems, data and business.', 'I study Management Information Systems at the University of Houston. I have a 3.9 GPA and graduate in December 2027.')
) as v (position, big_line, small_line)
where not exists (select 1 from public.story_lines);

insert into public.photos (position, title, image, shape, focus, story)
select * from (values
  (1, 'My snareline', 'assets/snareline.jpg', 'big', '40% 50%', 'I''ve been playing drums since I was 8. This is my snareline with the Guardians Drum and Bugle Corps.'),
  (2, 'The New Orleans crew', 'assets/capstone-neworleans-1.jpg', 'long', '50% 24%', 'Everyone from our Honors College trip in May 2025. I helped lead two of our evening talks.'),
  (3, 'Friendsgiving', 'assets/friendsgiving.jpg', 'big', '50% 60%', 'My friends and me at Friendsgiving.'),
  (4, 'On the RHA board', 'assets/rha-headshot.jpg', 'tall', '50% 50%', 'My headshot as Vice President of Administration for UH''s Residence Hall Association.'),
  (5, 'Garden work in New Orleans', 'assets/capstone-neworleans-2.jpg', 'tall', '45% 55%', 'We worked with community groups in neighborhoods still recovering from Hurricane Katrina.'),
  (6, 'My SAiD team at Bauer', 'assets/capstone-said-2.jpg', 'tall', '50% 100%', 'Fall 2025. I led this team, and we built a year-long plan for the SAiD Institute.'),
  (7, 'My siblings and me', 'assets/siblings.jpg', 'big', '60% 60%', 'This is what happens when you put the three of us in front of a camera.'),
  (8, 'My girlfriend and me', 'assets/partner.jpg', 'tall', '49% 50%', 'The two of us, catching the last of the sun.')
) as v (position, title, image, shape, focus, story)
where not exists (select 1 from public.photos);

insert into public.portfolio_projects (position, size, title, highlight, short_text, image, image_alt, focus, link, link_text)
select * from (values
  (1, 'featured', 'RHA Office Hours Tracker', '5 to 7 hours of tallying a week, down to 10 minutes.', 'Our board tracked office hours in a spreadsheet. I built a web app where all 11 of us check in with a PIN, and the totals add themselves up.', 'assets/officehours.jpg', 'The office hours board, where each exec member taps their name to clock in or out. Teammates'' names are blurred.', '50% 0%', 'https://bowale-olufiade.github.io/RHA-Office-Hours/', 'Open the live app'),
  (2, 'large', 'Residence Hall Maintenance Requests', '', 'Things break in a dorm all the time, and getting them fixed should be easy. Five of us built a simpler way for students to send in a request and follow it. I worked on the backend and ran our GitHub.', 'assets/maintenance-app.jpg', 'The maintenance request form, asking for a student ID, room number and dates', '50% 0%', 'https://main.d1eklplbtb75ii.amplifyapp.com/', 'Open the live app'),
  (3, 'large', 'Airbnb Market Analysis', '', 'If you wanted to start an Airbnb business in Seattle, what would you need to know first? I took 2,800+ listings and built a Tableau dashboard that compares price, weekly revenue and competition.', 'assets/airbnb-dashboard.jpg', 'Tableau dashboard with average price per bedroom, a map and bar chart of price by ZIP code, and weekly revenue for 2016.', '50% 50%', '', ''),
  (4, 'small', 'SAiD Institute', '', 'A nonprofit for Africans in the diaspora needed a way to keep going long term. I led a Bauer team that built them a year-long plan and found 7 funders to go after.', 'assets/capstone-said-1.jpg', 'Our Bauer team on a video call with the SAiD Institute', '50% 88%', 'assets/said-capstone-presentation.pdf', 'See our presentation'),
  (5, 'small', 'New Orleans capstone', '', '11 days with my Honors program, helping neighborhoods still recovering from Hurricane Katrina and getting to know the city.', 'assets/capstone-neworleans-1.jpg', 'Our Honors College group in New Orleans', '60% 60%', '', ''),
  (6, 'small', 'Calorie Tracker', '', 'I wanted to gain weight and didn''t want to pay for an app. So I built my own.', 'assets/calorie-tracker.jpg', 'The calorie tracker''s setup screen', '50% 30%', 'https://bowale-olufiade.github.io/Calorie-Tracker-WebApp/', 'Open the live app'),
  (7, 'small', 'Assignment Tracker', '', 'The sheet that got me through freshman year. A whole semester of due dates in one place, free to download.', 'assets/assignment-tracker.jpg', 'The assignment tracker spreadsheet, color-coded by class', '0% 50%', 'assets/assignment-tracker-template.xlsx', 'Download the template'),
  (8, 'small', 'Event Budget Sheet', '', 'How I kept track of our dorm''s event money. Whatever we don''t spend rolls over to the next event.', 'assets/budget-tracker.jpg', 'The event budget spreadsheet', '50% 50%', 'assets/budget-sheet-template.xlsx', 'Download the template')
) as v (position, size, title, highlight, short_text, image, image_alt, focus, link, link_text)
where not exists (select 1 from public.portfolio_projects);

insert into public.project_chapters (project_id, position, heading, body, image)
select p.id, v.position, v.heading, v.body, v.image from (values
  ('RHA Office Hours Tracker', 1, 'We had hours to hit', 'I''m on the executive board of UH''s Residence Hall Association. The university pays us for our work, so each of us has to put in a certain number of hours every week. We tracked all of it in one spreadsheet.', ''),
  ('RHA Office Hours Tracker', 2, 'The spreadsheet wasn''t cutting it', 'There are 11 of us. Adding up everyone''s time took 5 to 7 hours a week, and with hours typed in by hand, it was hard to be sure they were right. I wanted something faster and more accurate.', ''),
  ('RHA Office Hours Tracker', 3, 'So I built a new system', 'Now you find your name, type your PIN, and a timer starts. When you leave, you check out. By the end of the week the totals are already done.', 'assets/officehours.jpg'),
  ('RHA Office Hours Tracker', 4, 'Making it safe to share', 'Eleven people use the same page, so I had to think about who can change what. The app runs on a PostgreSQL database in Supabase. PINs are never saved as plain text, and the database itself checks every change. When one person checks in, everyone''s screen updates.', ''),
  ('RHA Office Hours Tracker', 5, 'Where it is now', 'Those 5 to 7 hours are down to about 10 minutes, and the board has logged more than 200 hours with it. You can flip back through past weeks or download everything when you need a report.', ''),
  ('Residence Hall Maintenance Requests', 1, 'Something in the dorm is always breaking', 'If you''ve lived on campus, you know. An appliance quits, something stops working, and you have to get somebody to fix it. I live in a dorm, so I''ve been through it too.', ''),
  ('Residence Hall Maintenance Requests', 2, 'We wanted an easier way', 'The way we send in requests now isn''t always reliable. So for our capstone in transaction processing, my team took on a problem we knew firsthand. We set out to build a simpler system where students send a request and can see what''s happening with it.', 'assets/maintenance-app.jpg'),
  ('Residence Hall Maintenance Requests', 3, 'Five of us, one semester', 'We built it on AWS between August and December 2026, using what we were learning in class. I ran the team''s GitHub, so I was the one bringing everybody''s code together.', ''),
  ('Residence Hall Maintenance Requests', 4, 'The part I worked on', 'I designed how the pieces fit: what students see, the rules in the middle, and the data underneath. Then I worked on the backend with AWS Lambda and DynamoDB, and wrote the checks that catch mistakes in the form before it''s sent.', ''),
  ('Residence Hall Maintenance Requests', 5, 'The bug that came out at night', 'We wrote a test plan with 87 cases, and it helped us find 7 bugs. One was hiding in the time zones. The system was turning away perfectly good requests just because they were sent in the evening. We fixed all 7 and tested them again.', ''),
  ('Residence Hall Maintenance Requests', 6, 'Try it yourself', 'The app is live, so go ahead and look around. It''s a class project and no one is on the other end, so please use made-up details.', ''),
  ('Airbnb Market Analysis', 1, 'Say you''re an investor', 'You want to start an Airbnb business in Seattle. What would you need to know before you put your money in? That was the case I worked through in the summer of 2026.', ''),
  ('Airbnb Market Analysis', 2, 'Half the data was noise', 'The dataset had everything: locations, property types, bedrooms, prices, reviews. About half of it was nothing I''d ever put in a chart. So before I built anything, I had to understand the data and decide what the investor really needed.', ''),
  ('Airbnb Market Analysis', 3, '22 million rows, 15 million allowed', 'Then I hit a wall. When I joined the listings to the calendar, I had about 22 million rows, and Tableau Public stops at 15 million. I narrowed it to one year and dropped the reviews table, since I didn''t need it. That got me under the limit.', ''),
  ('Airbnb Market Analysis', 4, 'Where, and how big?', 'Location came first. ZIP code 98119 averaged about $171, while 98125 was closer to $65. Size matters too. One bedroom averaged about $96, and six bedrooms averaged about $585.', 'assets/airbnb-dashboard.jpg'),
  ('Airbnb Market Analysis', 5, 'When to open the doors', 'I looked at revenue week by week. It started 2016 at around $1 million, climbed through the spring, and passed $2 million by early summer. If you want to live there part of the year, the start of the year is the time to do it. Rent it out in the summer.', ''),
  ('Airbnb Market Analysis', 6, 'What I''d tell the investor', 'One-bedroom places cost guests less and brought in the most money overall. But there were 1,811 of them, so you''d have a lot of company. Five-bedroom homes had only 20 listings. So it''s a choice between the busiest part of the market and the part with the least competition.', ''),
  ('SAiD Institute', 1, 'Who SAiD is', 'SAiD is a society for Africans in the diaspora, which means people of African descent living outside of Africa. They share African culture, books and traditions, and teach people about them.', 'assets/capstone-said-1.jpg'),
  ('SAiD Institute', 2, 'The problem', 'SAiD is a nonprofit, and they needed a way to keep going for the long run. Most of their money came from small, short-term local grants. That''s a lot of work for a little funding, and it makes it hard to plan ahead.', ''),
  ('SAiD Institute', 3, 'My part', 'I led our team of six from Bauer in fall 2025, and I worked on how the organization should run. I proposed a cycle of four quarters. Each one has its own mix of workshops, book events, grant deadlines, donor meetings and school partnerships, and the year ends with a gala.', ''),
  ('SAiD Institute', 4, 'Finding the money', 'As a team, we researched who could fund them and when to apply. We gave them 7 funders to go after, from the Ford and Mellon foundations to the National Endowment for the Humanities, Houston Endowment and the Texas Commission on the Arts.', ''),
  ('SAiD Institute', 5, 'Turning followers into donors', 'SAiD already had about 60,900 people following them on Instagram. We showed them how to use that: put a donate option on the website, sell merch, go live, offer memberships and send donors regular updates.', ''),
  ('SAiD Institute', 6, 'Presenting it', 'We pulled it all into one year-long plan and presented it to SAiD''s leaders.', 'assets/capstone-said-2.jpg'),
  ('New Orleans capstone', 1, 'Getting picked', 'I was selected for this capstone through the Honors program at Lone Star College, which is built around research. In May 2025 we spent 11 days in New Orleans.', 'assets/capstone-neworleans-1.jpg'),
  ('New Orleans capstone', 2, 'Helping out', 'Some neighborhoods are still recovering from Hurricane Katrina, nearly 20 years later. We worked alongside local groups like the Sankofa Community Development Corporation. Some days that meant gloves on and weeds out.', 'assets/capstone-neworleans-2.jpg'),
  ('New Orleans capstone', 3, 'Getting to know the city', 'You can''t understand New Orleans from a textbook. We walked the French Quarter and learned about its architecture, rode a riverboat on the Mississippi, and went out into the swamp. Then we kept going past what was on the schedule and explored more of the city on our own.', 'assets/neworleans-sign.jpg'),
  ('New Orleans capstone', 4, 'Talking it through', 'Every evening we sat down as a group, and I helped lead two of those talks. One was on the city''s history and culture. The other was on disaster relief and climate change, and what Katrina is still doing to New Orleans all these years later.', ''),
  ('Calorie Tracker', 1, 'I built this one for me', 'I was skinny and wanted to gain weight, but I wasn''t eating as much as I should, and I wasn''t consistent about it. I needed a way to keep track.', ''),
  ('Calorie Tracker', 2, 'I didn''t want to pay for an app', 'So I made my own. You tell it where you are, where you want to be, how active you are and how fast you want to go. It works out the daily target for you.', 'assets/calorie-tracker.jpg'),
  ('Assignment Tracker', 1, 'Freshman year was a lot', 'I had just gotten into the Honors program at Lone Star. I was juggling classes, research, assignments, volunteer work and chores at home, while still trying to have a social life. And I wanted good grades, because I always strive for excellence in school.', ''),
  ('Assignment Tracker', 2, 'Then I found a video', 'A creator on TikTok was sharing tips to help college freshmen stay productive, and one of them was an assignment tracker they''d built. It got me thinking about what mine would look like. So I made my own in Google Sheets.', 'assets/assignment-tracker.jpg'),
  ('Assignment Tracker', 3, 'Everything in one place', 'Every class gets a color. Every assignment gets a due date, a checkbox and the day I turned it in. It helped me plan my work, finish my homework and keep my grades up.', ''),
  ('Assignment Tracker', 4, 'Then I passed it on', 'It worked for me, so I shared the template with my classmates. You can have it too. It comes with a blank sheet, ready for your own semester.', ''),
  ('Event Budget Sheet', 1, 'I was in charge of the money', 'As Hall Council Administrator, I looked after the budget for our dorm''s events and community improvement projects. I also had to report the numbers to our Residence Life Coordinator, so they had to be right.', ''),
  ('Event Budget Sheet', 2, 'A better way to see it', 'I built a sheet that shows exactly what we''re spending. You add the item, the store, the price and how many, and it tells you what''s left for each event.', 'assets/budget-tracker.jpg'),
  ('Event Budget Sheet', 3, 'What happens to the leftovers?', 'I added a flex balance for that. If we didn''t use all the money set aside for one event, what''s left rolls over to the next one.', '')
) as v (project, position, heading, body, image)
join public.portfolio_projects p on p.title = v.project
where not exists (select 1 from public.project_chapters);

insert into public.work_history (position, dates, title, place, description)
select * from (values
  (1, 'Apr 2026 to now', 'Vice President of Administration', 'UH Residence Hall Association', 'I handle the agendas, rooms, budgets and records behind events serving 9K+ students, and work with 49 hall council members.'),
  (2, 'Jan 2026 to now', 'Sales Associate', 'Wazobia Market', '100 to 150 transactions a shift, about $10,000 in sales, and zero cash shortages.'),
  (3, 'Sept 2025 to Apr 2026', 'Hall Council Administrator', 'UH Residence Hall Association', 'I kept 30+ meetings and 14+ events running for 1.2K Quad residents.'),
  (4, 'Sept 2023 to May 2025', 'Honors Lead', 'Lone Star College-CyFair', 'I hosted 15+ student workshops and mentored peer apprentices.'),
  (5, 'June 2022 to Mar 2025', 'Drum Technician', 'Cypress Park High School', 'I taught the drumline and got them ready for regional, state and national-level performances.')
) as v (position, dates, title, place, description)
where not exists (select 1 from public.work_history);

insert into public.skill_groups (position, name, items)
select * from (values
  (1, 'Languages', 'SQL, Python, JavaScript, HTML and CSS'),
  (2, 'Data', 'Tableau, Power BI, Excel, data modeling and storytelling'),
  (3, 'AI', 'Claude, Claude Code, Microsoft Copilot'),
  (4, 'Tools', 'AWS, Supabase, GitHub, Microsoft Office')
) as v (position, name, items)
where not exists (select 1 from public.skill_groups);

insert into public.schools (position, name, description)
select * from (values
  (1, 'University of Houston', 'BBA in Management Information Systems. 3.9 GPA, graduating December 2027.'),
  (2, 'Lone Star College-CyFair', 'Associate of Arts in Business Administration with Honors. 3.7 GPA, May 2025.')
) as v (position, name, description)
where not exists (select 1 from public.schools);

insert into public.papers (position, title, description, semester, file)
select * from (values
  (1, 'From the Battlefield to the Stage', 'How drums went from giving orders in war to making art.', 'Fall 2023', 'assets/drums-battlefield-to-stage-HISTH1302-Fall2023.pdf'),
  (2, 'Buddhist and Daoist Philosophies in Journey to the West', '', 'Spring 2024', 'assets/journey-to-the-west-buddhist-daoist-ENGLH2332-Spring2024.pdf'),
  (3, 'Economic Impact of the COVID-19 Pandemic on Small Businesses', '', 'Spring 2024', 'assets/covid-small-business-impact-ECONH2302-Spring2024.pdf'),
  (4, 'Bridging the Gap: High School Policies in the U.S. and Finland', '', 'Spring 2024', 'assets/bridging-the-gap-us-finland-education-GOVT2332-Spring2024.pdf'),
  (5, 'Impact of the Missouri Compromise on Enslaved African Americans', '', 'Fall 2024', 'assets/missouri-compromise-enslaved-african-americans-HISTH1301-Fall2024.pdf'),
  (6, 'A Lone Star''s Loyalty: The Texas Pledge and State Identity', '', 'Fall 2024', 'assets/lone-stars-loyalty-texas-pledge-GOVTH2306-Fall2024.pdf'),
  (7, 'Realism and Abstraction: Michelangelo''s David and the Yoruba''s Ere Ibeji', '', 'Spring 2025', 'assets/realism-abstraction-david-ere-ibeji-ARTSH1301-Spring2025.pdf'),
  (8, 'The Persistence of Superstition', '', 'Spring 2025', 'assets/persistence-of-superstition-SPCHH1315-Spring2025.pdf')
) as v (position, title, description, semester, file)
where not exists (select 1 from public.papers);

insert into public.honors (position, title)
select * from (values
  (1, 'Dean''s List, Fall 2025 and Spring 2026'),
  (2, 'UH Transfer Excellence Scholarship'),
  (3, 'Jim Brown Political Science Scholar Award'),
  (4, 'President''s List, Spring 2025'),
  (5, 'Honors Chancellor Fellows'),
  (6, 'Distinguished Honor Roll, top 10% at Cypress Park High School'),
  (7, 'Most Outstanding Percussionist, CyPark Marching Band')
) as v (position, title)
where not exists (select 1 from public.honors);
