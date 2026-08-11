=====================================================
CATALYST JOB BOARD - PROJECT REFERENCE (git repo)
Last updated: 2026-08-11
=====================================================

Ei folder ta git e track korar jonno banano. Structure ta
asol WordPress site er moto kore sajano - tai kon file
asole kothay thake seta path dekhlei bojha jay.

GURUTTOPURNO: Ei folder theke site kichu LOAD kore na.
Asol site cholche: D:\xampp\htdocs\catalyst\
Ei folder e COPY rakha hoy jate git diff e change dekha jay.
Claude jokhon kono file change kore, ei folder eo sync kore dibe.


-----------------------------------------------------
FOLDER STRUCTURE
-----------------------------------------------------

wp-content\mu-plugins\catalyst-job-board.php
    << CUSTOM CODE - Claude er banano >>
    - Search form er custom dropdown (JS)
    - Apply form e placeholder text bosay
    - firstName/lastName/phone required kore
    Asol location: D:\xampp\htdocs\catalyst\wp-content\mu-plugins\
    Staging e deploy: same path e upload korlei hobe.

wp-content\themes\hello-elementor\
    << BASELINE COPY - ekhono kono change kora hoy nai >>
    Active theme er copy. Jodi kokhono template override
    (matador/ folder) add kora hoy, git diff e dekha jabe.

wp-content\plugins\matador-jobs-pro\
    << BASELINE COPY - kono change kora hoy nai, kora hobe o na >>
    Matador plugin er copy - shudhu reference er jonno.
    Plugin er file kokhono edit kora hobe na (update e muche jay).

job-board-custom.css
    << CUSTOM CODE - Claude er lekha >>
    Puro job board er design CSS. Eta DATABASE e thake:
    wp-admin > Appearance > Customize > Additional CSS
    Staging e deploy: ei file er text staging er Additional CSS
    box e paste kore Publish.

scripts\stage2-setup.php
scripts\stage3-css.php
    << Reference only - already run kora hoyeche >>
    Je WP-CLI script diye settings/page/CSS bosano hoyechilo.
    Abar run korar dorkar NAI.


-----------------------------------------------------
DATABASE E JA JA CHANGE ACHE (file nai, tai git eo nai)
-----------------------------------------------------

1. Matador Settings (wp-admin > Matador Jobs > Settings):
   - application_fields: firstName, lastName, email, phone,
     resume, message
   - application_privacy_field = 1 (consent checkbox ON)
   - application_terms_field = 0
   - show_job_meta = 1

2. Pages:
   - "Job Search" (ID 998): [matador_search] + [matador_jobs]
     shortcode diye notun content
   - Trash: "Job Search 2" (1003), "jobs" (1010),
     "jobs search" (1022)

3. Menu: "Careers" link "#" theke /job-search/ kora hoyeche

4. Customizer Additional CSS: job-board-custom.css er content


-----------------------------------------------------
STAGING E DEPLOY CHECKLIST (Stage 4)
-----------------------------------------------------

[ ] 1. Staging backup nao
[ ] 2. catalyst-job-board.php -> staging wp-content/mu-plugins/
[ ] 3. job-board-custom.css -> staging Customizer Additional CSS
[ ] 4. Matador Settings mirror koro (upore lekha ache)
[ ] 5. Job Search page er content same koro (staging eo ID 998)
[ ] 6. Trial page gulo trash koro (1003, 1010, 1022)
[ ] 7. Menu er Careers link -> /job-search/
       (staging e full URL: https://catalyst-pr.com/staging/7373/job-search/)
