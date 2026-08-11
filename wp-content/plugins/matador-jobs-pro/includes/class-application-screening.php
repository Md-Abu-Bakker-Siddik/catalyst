<?php // Package:Pro
/**
 * Matador / Application Screening
 *
 * This class enables the Application Screening features. It works by checking the setting and, if on, filtering the
 * default application status to -2. This then enables screening actions and UI during processing.
 *
 * @link        https://matadorjobs.com/
 *
 * @since       3.9.0
 *
 * @subpackage  Core
 * @copyright   (c) 2017-2021 Matador Software, LLC
 * @license     http://opensource.org/licenses/gpl-2.0.php GNU Public License
 * @package     Matador Jobs Board
 */

namespace matador;

// Exit if accessed directly
if ( ! defined( 'ABSPATH' ) || class_exists( 'Post_Type_Application' ) ) {
	exit;
}

use matador\MatadorJobs\Rest\Endpoint\SubmissionScreening;

/**
 * Class Application Screening
 */
class Application_Screening {

	/**
	 * Constructor.
	 *
	 * @since 3.9.0
	 */
	public function __construct() {

		if ( ! self::should_screen_applications() ) {

			return;
		}

		add_filter( 'matador_application_post_args_sync_status', [ __CLASS__, 'application_sync_status' ] );
	}

	/**
	 * Should Matador Screen Applications
	 *
	 * Function checks if Matador should use screen applications features or not. It first checks the setting and can
	 * be overridden by a filter.
	 *
	 * @since 3.9.0
	 *
	 * @return bool The active state of the application.
	 */
	public static function should_screen_applications(): bool {

		$setting = Matador::setting( 'applications_sync' );

		$active = ( 2 === (int) $setting );

		/**
		 * Filter: Should Screen Applications)
		 * @wordpress-filter `matador_application_should_screen_applications`
		 *
		 * @since 3.9.0
		 *
		 * @param bool $should
		 * @return bool
		 */
		return apply_filters( 'matador_application_should_screen_applications', $active );
	}

 	/**
	 * Application Sync Status for Screen Held Applications
	 *
	 * @since 3.9.0
	 *
	 * @return int The application sync status of -2 when application screening is active.
	 */
	public static function application_sync_status(): int {

		return -2;
	}

	/**
	 * Get Application Screening Control UI
	 *
	 * Retrieves the HTML for the application screen actions based on the given WordPress ID.
	 *
	 * @since 3.9.0
	 *
	 * @param int $wpid The WordPress post ID for a Matador Application post.
	 * @param string $referrer The return location for the link
	 *
	 * @return string The HTML for the traffic lights.
	 */
	public static function get_application_screen_control_ui( int $wpid, string $referrer = '' ): string {

		$html             = '<span class="matador-application-screen">';

		/**
		 * @wordpress-filter `matador_application_screen_control_options`
		 * Filter: Application Screen Control Options
		 *
		 * @since 3.9.0
		 *
		 * @param array $options Associative array of options in the shape of 'action' => 'label'.
		 * @return array
		 */
		$application_screen_control_options  = apply_filters( 'matador_application_screen_control_options', [
			'apply'  => __( 'Apply', 'matador-jobs' ),
			'add'    => __( 'Add', 'matador-jobs' ),
			'delete' => __( 'Reject', 'matador-jobs' ),
		] );

		if ( empty ( $application_screen_control_options ) ) {

			return '';
		}

		$application_data = get_post_meta( $wpid, Matador::variable( 'application_data' ), true );

		// remove apply option if not linked to job
		if ( empty( $application_data['jobs'] ) ) {
			unset( $application_screen_control_options['apply'] );
		}

		foreach ( $application_screen_control_options as $action => $label ) {
			$actionurl = self::get_action_url( $wpid, $action, $referrer );
			$format    = '<a href="%s" class="button application-screen-%s">%s</a> ';

			if ( $referrer === 'email' ) {
				$format     = '<a href="%s" class="button application-screen-%s" target="_blank">%s</a> ';
			}

			$html .= sprintf( $format, $actionurl, esc_attr( $action ), esc_html( $label ) );
		}

		return $html . "</span>";
	}

	/**
	 * Get Application Screening Reset UI
	 *
	 * Retrieves the HTML for the application screen reset based on the given WordPress ID.
	 *
	 * @since 3.9.0
	 *
	 * @param int $wpid The WordPress post ID for a Matador Application post.
	 *
	 * @return string The HTML for the traffic lights.
	 */
	public static function get_application_screen_reset_ui( int $wpid, string $referrer = '' ): string {

		$html            = '<span class="matador-application-screen">';

		/**
		 * @wordpress-filter `matador_application_screen_reset_options`
		 * Filter: Application Screen Reset Options
		 *
		 * @since 3.9.0
		 *
		 * @param array $options Associative array of options in the shape of 'action' => 'label'.
		 * @return array
		 */
		$traffic_options = apply_filters( 'matador_application_screen_reset_options', [
			'reset' => __( 'Reset', 'matador-jobs' ),
		] );

		foreach ( $traffic_options as $action => $label ) {
			$actionurl = self::get_action_url( $wpid, $action, $referrer );
			$html      .= sprintf( '<a href="%s" class="button application-screen-%s">%s</a> ', $actionurl, esc_attr( $action ), esc_html( $label ) );
		}

		return $html . "</span>";
	}

	/**
	 * Get Application Screening Action URL
	 *
	 * Generate the action URL for a WordPress ID and Application Screening action.
	 *
	 * @since 3.9.0
	 *
	 * @param int    $wpid     The WordPress ID.
	 * @param string $key      The action key.
	 * @param string $referrer The return location for the link.
	 *
	 * @return string The action URL for the given WordPress ID and key.
	 */
	public static function get_action_url( int $wpid, string $key, string $referrer = '' ): string {

		global $pagenow;

		$url = get_rest_url( get_current_blog_id(), SubmissionScreening::rest_namespace() . SubmissionScreening::get_route() );

		$url = add_query_arg(
			[
				'id'       => $wpid,
				'hash'     => get_post_meta( $wpid, Matador::variable( 'submission_actions_hash' ), true ),
				'action'   => $key,
				'referrer' => ( '' === $referrer || 'email' === $referrer ) ? admin_url( $pagenow ) : $referrer,
			],
			$url
		);

		return $url;
	}
}
