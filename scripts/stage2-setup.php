<?php
/**
 * Catalyst Stage 2: settings + page structure cleanup (local).
 * Run: wp eval-file stage2-setup.php
 */

// 1. Matador settings: Sharon's apply-form fields + consent checkbox + job meta display.
$settings = get_option( 'matador-settings' );

$settings['application_fields']        = array( 'firstName', 'lastName', 'email', 'phone', 'resume', 'message' );
$settings['application_privacy_field'] = '1'; // consent checkbox (standard Matador feature)
$settings['application_terms_field']   = '0'; // terms checkbox not requested by client
$settings['show_job_meta']             = '1'; // show location/type/category info on listings

update_option( 'matador-settings', $settings );
echo "OK settings updated\n";

// 2. Rebuild "Job Search" page (998) with a clean structure.
$content = <<<'HTML'
<!-- wp:shortcode -->
[matador_search fields="keyword,location,category" class="catalyst-jobs-search"]
<!-- /wp:shortcode -->

<!-- wp:shortcode -->
[matador_jobs as="listing" fields="title,info,content,link" content_limit="200" class="catalyst-jobs-listing"]
<!-- /wp:shortcode -->
HTML;

$updated = wp_update_post( array(
	'ID'           => 998,
	'post_title'   => 'Job Search',
	'post_content' => $content,
), true );

echo is_wp_error( $updated ) ? 'ERROR page 998: ' . $updated->get_error_message() . "\n" : "OK page 998 rebuilt\n";

// 3. Trash the trial pages.
foreach ( array( 1003, 1010, 1022 ) as $id ) {
	$r = wp_trash_post( $id );
	echo $r ? "OK trashed $id\n" : "ERROR trashing $id\n";
}
