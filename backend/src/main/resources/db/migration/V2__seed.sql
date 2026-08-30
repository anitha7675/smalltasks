INSERT INTO projects (name, description, status, created_at, updated_at)
VALUES ('Website Redesign', 'Revamp the marketing website', 'ACTIVE', now(), now()),
       ('Mobile App', 'Build the companion mobile app', 'ACTIVE', now(), now());

INSERT INTO tasks (title, description, status, priority, due_date, project_id, created_at, updated_at)
VALUES ('Design homepage mockup', 'Create Figma mockups for the new homepage', 'IN_PROGRESS', 'HIGH', CURRENT_DATE + 7,
        (SELECT id FROM projects WHERE name = 'Website Redesign'), now(), now()),
       ('Set up CI pipeline', 'Configure build and test pipeline', 'TODO', 'MEDIUM', NULL,
        (SELECT id FROM projects WHERE name = 'Website Redesign'), now(), now()),
       ('Define app navigation', 'Plan the navigation structure', 'TODO', 'LOW', CURRENT_DATE + 14,
        (SELECT id FROM projects WHERE name = 'Mobile App'), now(), now());
