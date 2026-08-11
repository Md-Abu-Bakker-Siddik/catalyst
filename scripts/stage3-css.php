<?php
/**
 * Catalyst Stage 3: job board styling.
 * Writes CSS into Customizer "Additional CSS" (easy to copy to staging later).
 * Run: wp eval-file stage3-css.php
 */

$css = <<<'CSS'
/* ============================================================
   CATALYST JOB BOARD (Matador Jobs) — custom styling
   Scope: Job Search page (998), single jobs, apply pages, jobs archive
   ============================================================ */

/* ---------- 1. Hero band (fixes invisible transparent header) ---------- */
body.page-id-998 .page-header,
body.single-matador-job-listings .page-header,
body.post-type-archive-matador-job-listings .page-header {
  background: linear-gradient(135deg, #0B2015 0%, #17402C 100%);
  margin: 0 calc(50% - 50vw) 0;
  padding: 168px clamp(20px, 8vw, 120px) 88px;
}
body.page-id-998 .page-header .entry-title,
body.single-matador-job-listings .page-header .entry-title,
body.post-type-archive-matador-job-listings .page-header .entry-title {
  color: #ffffff;
  font-size: clamp(2rem, 4vw, 3rem);
  font-weight: 700;
  line-height: 1.15;
  margin: 0;
  max-width: 1200px;
  margin-inline: auto;
}
body.single-matador-job-listings .page-header .entry-title em { font-style: normal; }

/* ---------- 2. Content container ---------- */
body.page-id-998 .page-content,
body.single-matador-job-listings .page-content,
body.post-type-archive-matador-job-listings .page-content,
body.single-matador-job-listings .entry-content,
body.page-id-998 .entry-content {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 24px 70px;
}

/* ---------- 3. Search bar (floating card over hero) ---------- */
.catalyst-jobs-search {
  background: #ffffff;
  border-radius: 16px;
  padding: 18px;
  box-shadow: 0 18px 45px rgba(11, 32, 21, 0.16);
  margin: -52px 0 44px;
  position: relative;
  z-index: 5;
}
.catalyst-jobs-search .matador-search-form {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  margin: 0;
}
.catalyst-jobs-search .matador-search-form-field-group { align-self: center; }
.catalyst-jobs-search .matador-search-submit { margin: 0; display: block; }
.catalyst-jobs-search .matador-search-form-field-group {
  flex: 1 1 210px;
  margin: 0;
}
.catalyst-jobs-search .matador-search-form-field-submit { flex: 0 0 auto; }
.catalyst-jobs-search input[type="text"],
.catalyst-jobs-search select {
  width: 100%;
  height: 54px;
  padding: 0 16px;
  border: 1px solid #E3EAE5;
  border-radius: 10px;
  background: #F7FAF8;
  font-size: 1rem;
  color: #14281D;
}
.catalyst-jobs-search input[type="text"]:focus,
.catalyst-jobs-search select:focus {
  outline: none;
  border-color: #1E7A4C;
  box-shadow: 0 0 0 3px rgba(30, 122, 76, 0.15);
}
.catalyst-jobs-search .matador-search-submit {
  height: 54px;
  padding: 0 34px;
  background: #1E7A4C;
  color: #ffffff;
  border: none;
  border-radius: 10px;
  font-size: 0.95rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  cursor: pointer;
  transition: background 0.2s ease;
}
.catalyst-jobs-search .matador-search-submit:hover { background: #176240; }

/* ---------- 3b. Custom dropdown (replaces ugly native select list) ---------- */
.cat-select { position: relative; width: 100%; }
.cat-select select {
  position: absolute !important;
  opacity: 0;
  pointer-events: none;
  width: 1px;
  height: 1px;
}
.cat-select-toggle {
  width: 100%;
  height: 54px;
  padding: 0 42px 0 16px;
  border: 1px solid #E3EAE5;
  border-radius: 10px;
  background: #F7FAF8;
  font-size: 1rem;
  color: #14281D;
  text-align: left;
  cursor: pointer;
  position: relative;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}
.cat-select-toggle::after {
  content: "";
  position: absolute;
  right: 18px;
  top: 50%;
  width: 9px;
  height: 9px;
  border-right: 2px solid #5C6B63;
  border-bottom: 2px solid #5C6B63;
  transform: translateY(-70%) rotate(45deg);
  transition: transform 0.2s ease;
}
.cat-select.open .cat-select-toggle,
.cat-select-toggle:focus {
  outline: none;
  border-color: #1E7A4C;
  box-shadow: 0 0 0 3px rgba(30, 122, 76, 0.15);
}
.cat-select.open .cat-select-toggle::after { transform: translateY(-30%) rotate(225deg); }
.cat-select-panel {
  position: absolute;
  top: calc(100% + 8px);
  left: 0;
  right: 0;
  background: #ffffff;
  border: 1px solid #E3EAE5;
  border-radius: 12px;
  box-shadow: 0 18px 45px rgba(11, 32, 21, 0.18);
  max-height: 280px;
  overflow-y: auto;
  z-index: 50;
  display: none;
  padding: 6px;
}
.cat-select.open .cat-select-panel { display: block; }
.cat-select-option {
  padding: 12px 14px;
  border-radius: 8px;
  cursor: pointer;
  color: #14281D;
  transition: background 0.15s ease;
}
.cat-select-option:hover { background: #EAF5EF; }
.cat-select-option.is-selected {
  background: #1E7A4C;
  color: #ffffff;
  font-weight: 600;
}

/* ---------- 4. Job cards ---------- */
.matador-jobs-listing {
  display: grid;
  gap: 20px;
  margin: 0 0 50px;
  padding: 0;
}
.matador-job-listing {
  background: #ffffff;
  border: 1px solid #E3EAE5;
  border-radius: 16px;
  padding: 28px 30px;
  transition: box-shadow 0.25s ease, transform 0.25s ease, border-color 0.25s ease;
}
.matador-job-listing:hover {
  box-shadow: 0 16px 38px rgba(11, 32, 21, 0.10);
  transform: translateY(-3px);
  border-color: #BFD6C9;
}
.matador-job-header :is(h2, h3, h4) {
  margin: 0 0 10px;
  font-size: 1.35rem;
  line-height: 1.3;
}
.matador-job-header a {
  color: #14281D;
  text-decoration: none;
  transition: color 0.2s ease;
}
.matador-job-header a:hover { color: #1E7A4C; }
.matador-job-listing p { color: #5C6B63; margin: 0 0 18px; }
/* Kill stray list bullets inside job cards and forms */
.matador-jobs-listing li,
.matador-job-navigation li,
.matador-application li,
.matador-job-meta li { list-style: none !important; }
.matador-jobs-listing ul,
.matador-application ul { padding-left: 0; }

/* Job meta row (location / type / category) */
.matador-job-meta {
  list-style: none;
  display: flex;
  flex-wrap: wrap;
  gap: 8px 22px;
  margin: 0 0 14px;
  padding: 0;
  color: #5C6B63;
  font-size: 0.92rem;
}
.matador-job-meta li { margin: 0; }
.matador-job-meta .matador-job-meta-label { font-weight: 600; color: #14281D; }
/* Hide meta rows that have no value yet (e.g. "Job #" before Bullhorn sync) */
.matador-job-field-value- { display: none !important; }

/* Apply Now / More Info links */
.matador-job-navigation {
  list-style: none;
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 14px;
  padding: 0;
  margin: 8px 0 0;
}
.matador-job-navigation li { margin: 0; }
.matador-job-navigation a {
  text-decoration: none;
  font-weight: 600;
  color: #1E7A4C;
  transition: color 0.2s ease, background 0.2s ease;
}
.matador-job-navigation a[href$="/apply"],
.matador-job-navigation a[href$="/apply/"] {
  display: inline-block;
  background: #1E7A4C;
  color: #ffffff;
  padding: 11px 24px;
  border-radius: 9px;
}
.matador-job-navigation a[href$="/apply"]:hover,
.matador-job-navigation a[href$="/apply/"]:hover { background: #176240; }

/* ---------- 5. Single job page content ---------- */
body.single-matador-job-listings .page-content h2 {
  font-size: 1.35rem;
  color: #14281D;
  margin: 2.1em 0 0.6em;
}
body.single-matador-job-listings .page-content li { color: #42524A; }

/* ---------- 6. Application form ---------- */
.matador-application {
  max-width: 780px;
  background: #ffffff;
  border: 1px solid #E3EAE5;
  border-radius: 16px;
  padding: 34px clamp(20px, 4vw, 44px);
  margin: 14px 0 50px;
  box-shadow: 0 10px 30px rgba(11, 32, 21, 0.06);
}
.matador-application ul { list-style: none; margin: 0; padding: 0; }
.matador-field-group { margin: 0 0 22px; }
/* Labels hidden — placeholders carry the field names (consent checkbox label stays) */
.matador-application .matador-field-group:not(.matador-field-type-checkbox) > label,
.matador-application .matador-field-group:not(.matador-field-type-checkbox) > .matador-label,
.matador-application .matador-field-group:not(.matador-field-type-checkbox) > .matador-field-label {
  display: none;
}
.matador-application input::placeholder,
.matador-application textarea::placeholder { color: #6B7A72; opacity: 1; }
.matador-application input[type="text"],
.matador-application input[type="email"],
.matador-application input[type="tel"],
.matador-application textarea {
  width: 100%;
  border: 1px solid #E6E6E6;
  border-radius: 10px;
  background: #E6E6E6;
  padding: 14px 16px;
  font-size: 1rem;
  color: #14281D;
}
.matador-application textarea { min-height: 130px; }
.matador-application input:focus,
.matador-application textarea:focus {
  outline: none;
  border-color: #1E7A4C;
  box-shadow: 0 0 0 3px rgba(30, 122, 76, 0.15);
}
.matador-field-description { color: #5C6B63; font-size: 0.88rem; margin-top: 6px; }

/* Consent checkbox row */
.matador-field-privacy_policy_opt_in label {
  display: flex;
  gap: 10px;
  align-items: flex-start;
  font-weight: 400;
  color: #42524A;
  line-height: 1.5;
}
.matador-application input[type="checkbox"] {
  accent-color: #1E7A4C;
  width: 18px;
  height: 18px;
  margin-top: 3px;
  flex: none;
}

/* Buttons */
.matador-application .matador-button,
.matador-application button[type="submit"],
.matador-application input[type="submit"] {
  background: #1E7A4C;
  color: #ffffff;
  border: none;
  border-radius: 10px;
  padding: 15px 38px;
  font-size: 0.95rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  cursor: pointer;
  transition: background 0.2s ease;
}
.matador-application .matador-button:hover,
.matador-application button[type="submit"]:hover,
.matador-application input[type="submit"]:hover { background: #176240; }
.matador-button.matador-button-secondary {
  background: transparent;
  color: #1E7A4C;
  border: 1.5px solid #1E7A4C;
}

/* ---------- 7. Responsive ---------- */
@media (max-width: 782px) {
  body.page-id-998 .page-header,
  body.single-matador-job-listings .page-header,
  body.post-type-archive-matador-job-listings .page-header {
    padding: 128px 20px 64px;
  }
  .catalyst-jobs-search { margin-top: -36px; padding: 14px; }
  .catalyst-jobs-search .matador-search-form-field-group { flex: 1 1 100%; }
  .catalyst-jobs-search .matador-search-submit { width: 100%; }
  .matador-job-listing { padding: 22px 20px; }
  .matador-job-navigation a[href$="/apply"],
  .matador-job-navigation a[href$="/apply/"] { width: 100%; text-align: center; }
}
CSS;

$result = wp_update_custom_css_post( $css );

if ( is_wp_error( $result ) ) {
	echo 'ERROR: ' . $result->get_error_message() . "\n";
} else {
	echo "OK custom CSS saved (" . strlen( $css ) . " bytes)\n";
}
