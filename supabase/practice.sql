-- =====================================================================
-- SQL PRACTICE ON YOUR OWN SITE
-- Run ONE statement at a time in the SQL Editor.
-- =====================================================================

-- SELECT: see your scroll lines in order
select position, big_line, small_line from story_lines order by position;

-- UPDATE: change one line. Always include WHERE, or every row changes.
update story_lines set small_line = 'Your new words here.' where position = 2;

-- INSERT: add a photo
insert into photos (position, title, story, image, shape)
values (9, 'My new photo', 'The story behind it.', 'https://your-photo-link', 'wide');

-- UPDATE: hide something without deleting it
update photos set show = false where title = 'My new photo';

-- JOIN: every project next to its story chapters
select p.title, c.position, c.heading
from portfolio_projects p
join project_chapters c on c.project_id = p.id
order by p.position, c.position;

-- INSERT with a subquery: add a chapter without looking up the project's id
insert into project_chapters (project_id, position, heading, body)
select id, 6, 'What I learned', 'Your words here.'
from portfolio_projects where title = 'RHA Office Hours Tracker';

-- LEFT JOIN + GROUP BY: how many chapters does each project have?
select p.title, count(c.id) as chapters
from portfolio_projects p
left join project_chapters c on c.project_id = p.id
group by p.title
order by chapters desc;
