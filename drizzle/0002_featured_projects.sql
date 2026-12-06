INSERT INTO "content" ("slug", "category", "title", "excerpt", "status", "published_at", "s3_key", "meta")
VALUES
  ('bottega-ui', 'project', 'bottega-ui', 'Placeholder description.', 'published', now(), 'projects/bottega-ui.mdx',
    '{"status":"wip","tags":[],"featured":1,"cardLine":"Placeholder card line.","lastUpdated":"2026-12-06","repo":"https://github.com/kcaparas1630/bottega-ui"}'),
  ('bottega-ui-site', 'project', 'bottega-ui-site', 'Placeholder description.', 'published', now(), 'projects/bottega-ui-site.mdx',
    '{"status":"wip","tags":[],"featured":2,"cardLine":"Placeholder card line.","lastUpdated":"2026-12-05","repo":"https://github.com/kcaparas1630/bottega-ui-site"}'),
  ('diplex', 'project', 'Diplex', 'Placeholder description.', 'published', now(), 'projects/diplex.mdx',
    '{"status":"wip","tags":[],"featured":3,"cardLine":"Placeholder card line.","lastUpdated":"2026-11-12","repo":"https://github.com/kcaparas1630/Diplex"}'),
  ('fireflybc', 'project', 'FireflyBC', 'Placeholder description.', 'published', now(), 'projects/fireflybc.mdx',
    '{"status":"wip","tags":[],"featured":4,"cardLine":"Placeholder card line.","lastUpdated":"2026-11-12","repo":"https://github.com/kcaparas1630/FireflyBC"}')
ON CONFLICT ("category", "slug") DO UPDATE
  SET "meta" = "content"."meta" || jsonb_build_object(
    'featured', EXCLUDED."meta"->'featured',
    'repo', EXCLUDED."meta"->'repo'
  );
