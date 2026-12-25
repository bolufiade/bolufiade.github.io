-- =====================================================================
-- CATCH-UP (Dec 25, 2026): new scroll text, project stories and photos
-- Only run this if you ALREADY ran an older portfolio-house.sql.
-- If you haven't, skip this file: the newest portfolio-house.sql has it all.
--
-- It replaces the scroll text, the short text and story parts of these 8
-- projects, and the 8 photos on the wall. If you edited those in Supabase, those edits are replaced.
-- Nothing else is touched. begin/commit means it all works or nothing changes.
-- =====================================================================
begin;

update public.portfolio_projects p set short_text = v.short_text
from (values
  ('RHA Office Hours Tracker', 'Our board tracked office hours in a spreadsheet. I built a web app where all 11 of us check in with a PIN, and the totals add themselves up.'),
  ('Residence Hall Maintenance Requests', 'Things break in a dorm all the time, and getting them fixed should be easy. Five of us built a simpler way for students to send in a request and follow it. I worked on the backend and ran our GitHub.'),
  ('Airbnb Market Analysis', 'If you wanted to start an Airbnb business in Seattle, what would you need to know first? I took 2,800+ listings and built a Tableau dashboard that compares price, weekly revenue and competition.'),
  ('SAiD Institute', 'A nonprofit for Africans in the diaspora needed a way to keep going long term. I led a Bauer team that built them a year-long plan and found 7 funders to go after.'),
  ('New Orleans capstone', '11 days with my Honors program, helping neighborhoods still recovering from Hurricane Katrina and getting to know the city.'),
  ('Calorie Tracker', 'I wanted to gain weight and didn''t want to pay for an app. So I built my own.'),
  ('Assignment Tracker', 'The sheet that got me through freshman year. A whole semester of due dates in one place, free to download.'),
  ('Event Budget Sheet', 'How I kept track of our dorm''s event money. Whatever we don''t spend rolls over to the next event.')
) as v (title, short_text)
where p.title = v.title;

update public.portfolio_projects set image = 'assets/maintenance-app.jpg', image_alt = 'The maintenance request form, asking for a student ID, room number and dates', focus = '50% 0%', link = 'https://main.d1eklplbtb75ii.amplifyapp.com/', link_text = 'Open the live app'
where title = 'Residence Hall Maintenance Requests';
update public.portfolio_projects set image_alt = 'The office hours board, where each exec member taps their name to clock in or out. Teammates'' names are blurred.' where title = 'RHA Office Hours Tracker';

delete from public.project_chapters where project_id in (
  select id from public.portfolio_projects where title in ('RHA Office Hours Tracker', 'Residence Hall Maintenance Requests', 'Airbnb Market Analysis', 'SAiD Institute', 'New Orleans capstone', 'Calorie Tracker', 'Assignment Tracker', 'Event Budget Sheet')
);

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
join public.portfolio_projects p on p.title = v.project;

-- the scroll text: three stops now, instead of five
delete from public.story_lines where position between 1 and 5;
insert into public.story_lines (position, big_line, small_line) values
  (1, 'Hi, I''m Bowale.', 'Thank you for visiting my portfolio house. This is where you get to see a bit more of me that I couldn''t fit on my resume.'),
  (2, 'I started out wanting to be an accountant.', 'I liked numbers, money, and following where it all goes.
But I didn''t want to do that forever. AI and technology were changing everything. I wanted a career that could grow with them.
MIS turned out to be the perfect fit. I get to stay close to the business and still build the technical side.'),
  (3, 'I''m looking for analyst work between systems, data and business.', 'I study Management Information Systems at the University of Houston. I have a 3.9 GPA and graduate in December 2027.');

-- photos: allow the new "big" shape, then swap in the new set
alter table public.photos drop constraint if exists photos_shape_check;
alter table public.photos add constraint photos_shape_check check (shape in ('tall', 'wide', 'long', 'big'));
delete from public.photos where image in ('assets/snareline.jpg', 'assets/capstone-neworleans-1.jpg', 'assets/friendsgiving.jpg', 'assets/rha-headshot.jpg', 'assets/capstone-neworleans-2.jpg', 'assets/capstone-said-2.jpg', 'assets/siblings.jpg', 'assets/partner.jpg');
insert into public.photos (position, title, image, shape, focus, story) values
  (1, 'My snareline', 'assets/snareline.jpg', 'big', '40% 50%', 'I''ve been playing drums since I was 8. This is my snareline with the Guardians Drum and Bugle Corps.'),
  (2, 'The New Orleans crew', 'assets/capstone-neworleans-1.jpg', 'long', '50% 24%', 'Everyone from our Honors College trip in May 2025. I helped lead two of our evening talks.'),
  (3, 'Friendsgiving', 'assets/friendsgiving.jpg', 'big', '50% 60%', 'My friends and me at Friendsgiving.'),
  (4, 'On the RHA board', 'assets/rha-headshot.jpg', 'tall', '50% 50%', 'My headshot as Vice President of Administration for UH''s Residence Hall Association.'),
  (5, 'Garden work in New Orleans', 'assets/capstone-neworleans-2.jpg', 'tall', '45% 55%', 'We worked with community groups in neighborhoods still recovering from Hurricane Katrina.'),
  (6, 'My SAiD team at Bauer', 'assets/capstone-said-2.jpg', 'tall', '50% 100%', 'Fall 2025. I led this team, and we built a year-long plan for the SAiD Institute.'),
  (7, 'My siblings and me', 'assets/siblings.jpg', 'big', '60% 60%', 'This is what happens when you put the three of us in front of a camera.'),
  (8, 'My girlfriend and me', 'assets/partner.jpg', 'tall', '49% 50%', 'The two of us, catching the last of the sun.');

commit;
