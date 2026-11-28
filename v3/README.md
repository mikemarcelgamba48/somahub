# SOMAHUB v3 — Supabase-connected prototype

This development version lives in `/v3` on the `v3-supabase` branch. It does not replace the current live website at the repository root.

## Included
- Supabase email/password sign-up and sign-in.
- Student profile creation.
- School selection and membership requests.
- School feed access only for approved members.
- Adult school representative onboarding application form.
- Applicant-only access to their own application status.
- School reviewer dashboard for membership approval and rejection.
- Report queue for assigned reviewers.
- Ability for assigned reviewers to hide reported posts and comments.
- Row Level Security for reviewer assignments, membership decisions, applications, and moderation actions.

## School onboarding and verification

The onboarding form is for an adult who is officially authorized by a school. Students must not submit it. The form collects the official school name, county, school website, institutional email, and the representative's role. It does not request identity-document uploads, personal phone numbers, or student information.

Submitting a form does **not** publish a school or grant reviewer access. Applications stay pending until the project owner independently verifies the school and representative using contact details published by the school itself. Do not rely only on the website or email typed into the application. Do not add a school based on an unverified message or social-media account.

### Project-owner review steps

1. Open the Supabase project SQL Editor while signed in as the project owner.
2. Inspect pending applications:

```sql
select id, applicant_id, school_name, county, official_website,
       institutional_email, representative_role, submitted_at
from public.school_applications
where status = 'pending'
order by submitted_at;
```

3. Independently verify the school through its official public website and official school contact channel. Confirm that the applicant is an adult authorized school representative. Do not ask the applicant to send identity documents or sensitive personal information through SOMAHUB.
4. Only after verification, replace the application UUID below and run this transaction. It creates the school, approves the application, and assigns the verified applicant account as that school's reviewer:

```sql
begin;

do $$
declare
  app public.school_applications%rowtype;
  new_school_id uuid;
begin
  select * into app
  from public.school_applications
  where id = 'REPLACE-WITH-APPLICATION-UUID'::uuid
    and status = 'pending'
  for update;

  if not found then
    raise exception 'Pending application not found';
  end if;

  insert into public.schools (name, county, is_active)
  values (app.school_name, app.county, true)
  returning id into new_school_id;

  update public.school_applications
  set status = 'approved',
      school_id = new_school_id,
      reviewed_at = now(),
      reviewer_note = 'School and representative independently verified.'
  where id = app.id;

  insert into public.school_reviewers (school_id, user_id)
  values (new_school_id, app.applicant_id);
end $$;

commit;
```

5. If an application cannot be verified, reject it instead. Replace the UUID and use a short, non-sensitive explanation:

```sql
update public.school_applications
set status = 'rejected',
    reviewed_at = now(),
    reviewer_note = 'Unable to verify through official school channels.'
where id = 'REPLACE-WITH-APPLICATION-UUID'::uuid
  and status = 'pending';
```

Reviewer assignments are not self-service. The browser client has no permission to approve applications, create schools, or assign reviewers. Do not assign a student or an unverified person as a reviewer. Remove a reviewer's assignment promptly if they leave the role.

## Reviewer governance
The reviewer dashboard appears only for accounts already assigned in `public.school_reviewers`. Reviewers can approve/reject membership requests, inspect school reports, and hide reported posts/comments for schools assigned to them. Database policies restrict reviewer access to assigned schools.

## Deployment
The v3 files are on the separate `v3-supabase` branch. The existing GitHub Pages site remains unchanged. The root Pages deployment does not automatically publish this branch's `/v3` folder. Preview/deployment must be configured separately and reviewed before launch.

## Required before student launch
1. Independently verify each school and its adult reviewer.
2. Configure Supabase Auth email confirmation and allowed redirect URLs for the final site URL.
3. Test application submission and status visibility with separate accounts.
4. Test membership approval/rejection with separate student and reviewer accounts.
5. Test report submission, report visibility, and hiding content with separate accounts.
6. Confirm pending/rejected members cannot read school posts and reviewers cannot access unassigned schools.
7. Establish a real human moderation process, safeguarding escalation route, and response times before inviting learners.
8. Review applicable Kenyan child-data/privacy requirements and obtain appropriate adult/school oversight before collecting student data.
9. Run a security review on the final deployed domain.

## Safety and privacy
This prototype may be used by minors. It has no public student directory, direct messages, calls, location sharing, media uploads, or public profiles. Do not add these features without a strong age-appropriate safety and moderation design. Never put a Supabase service-role or secret key in browser code. The browser uses only a publishable key; database access remains protected by RLS.

This is a development prototype, not a verified school service and not ready for public student use.