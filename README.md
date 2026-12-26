# My portfolio house

Live here: https://bolufiade.github.io

You scroll up to a house, come inside, and get to know me. The season and time of day match Houston, and you can touch the tree. Turn the switch off to see the opposite time of day.

Built with HTML, CSS and JavaScript. The words, photos and project stories come from Supabase.

## Changing what's on the site

Sign in to Supabase and edit the tables. No code needed.

| Table | What it holds |
|---|---|
| `site_text` | headings, links, email |
| `story_lines` | the words you see while scrolling |
| `photos` | the photo wall |
| `portfolio_projects` | the short version of each project |
| `project_chapters` | the longer project stories |
| `work_history`, `skill_groups`, `schools`, `papers`, `honors` | everything else |

Untick `show` on a row to hide it from the site.

## Files

- `index.html`, `css/`, `js/`: the site
- `js/scene.js` draws the house, `js/tree.js` is the tree, `js/sky.js` works out Houston's season and time
- `js/backup.js`: a copy of the Supabase content, used if Supabase is asleep. GitHub refreshes it every Monday and Thursday, so don't edit it by hand
- `supabase/portfolio-house.sql`: creates the tables. Safe to run again, it never overwrites edits
- `supabase/practice.sql`: SQL practice on this site's own data

**Don't run anything in `old-site/`.** Those files are from the first version and some of them delete content.
