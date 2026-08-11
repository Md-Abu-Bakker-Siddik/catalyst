<?php
/**
 * Matador / Admin Notices
 *
 * Manages admin notices.
 *
 * @link        https://matadorjobs.com/
 *
 * @since       3.0.0
 *
 * @package     Matador Jobs Board
 * @subpackage  Admin
 * @author      Matador Software LLC, Jeremy Scott, Paul Bearne
 * @copyright   (c) 2017-2021 Matador Software, LLC
 *
 * @license     http://opensource.org/licenses/gpl-3.0.php GNU Public License
 */

namespace matador;

use matador\MatadorJobs\Core\Severity;
use matador\MatadorJobs\Core\Logger;


if ( ! defined( 'ABSPATH' ) || class_exists( 'Admin_Notices' ) ) {
	exit;
}

/**
 * Class Admin Notices
 *
 * @since 3.0.0
 */
class Admin_Notices {

	/**
	 * Transient Key
	 *
	 * @since 3.0.0
	 *
	 * @var string
	 */
	public static $transient_key = 'matador_admin_notices';

	/**
	 * Initialize the class and set its properties.
	 *
	 * @since   3.0.0
	 */
	public function __construct() {
		add_action( 'admin_notices', array( $this, 'admin_notices' ) );
		add_action( 'admin_notices', array( __CLASS__, 'career_portal_domain_root_admin_alert' ) );
		add_action( 'admin_notices', [ __CLASS__, 'matador_400_announcement' ] );

	}

	/**
	 * Add (Admin Notice)
	 *
	 * @since 3.0.0
	 *
	 * @param string $message The message for the Admin Notice. Required.
	 * @param string $type The type for the Admin Notice. Choose from 'success', 'info', 'warning', and 'error'.
	 *     Default 'info'.
	 * @param string $name A name for the admin notice. Recommended but optional. Default is an empty string.
	 *
	 * @return void
	 */
	public static function add( $message, $type = 'info', $name = '' ) {

		$possible_types = [ 'success', 'info', 'warning', 'error' ];

		if ( ! in_array( $type, $possible_types, true ) ) {
			$type = 'info';
		}

		switch ( $type ) {
			case'success':
				$type = Severity::NOTE;
				break;
			case 'info':
				$type = Severity::INFO;
				break;
			case 'warning':
				$type = Severity::WARNING;
				break;
			case 'error':
				$type = Severity::ERROR;
				break;
		}

		$notices = get_transient( self::$transient_key );

		if ( ! $notices ) {
			$notices = [];
		}

		if ( empty( $notices ) || self::is_not_duplicate( $notices, $name ) ) {

			$notices[] = array(
				'message' => $message,
				'type'    => $type,
				'name'    => $name,
			);
			Logger::entry( $name, $message, $type );
		}

		set_transient( self::$transient_key, $notices );
	}

	/**
	 * Remove (Admin Notice)
	 *
	 * @since 3.0.0
	 *
	 * @param string $name The name of the admin notice to be removed. Required.
	 *
	 * @return void
	 */
	public static function remove( $name ) {

		$notices = get_transient( self::$transient_key );

		if ( $notices && is_array( $notices ) ) {
			foreach ( $notices as $key => $notice ) {
				if ( array_key_exists( 'name', $notice ) && $name === $notice['name'] ) {
					unset( $notices[ $key ] );
				}
			}
			if ( ! empty( $notices ) ) {
				set_transient( self::$transient_key, $notices );
			} else {
				delete_transient( self::$transient_key );
			}
		}
	}

	/**
	 * Admin Notices
	 *
	 * @since   3.0.0
	 *
	 * @return void
	 */
	public function admin_notices() {

		$notices = get_transient( self::$transient_key );

		if ( null === Matador::setting( 'bullhorn_api_assistant' ) && get_current_screen()->id !== 'matador-job-listings_page_connect-to-bullhorn' ) {
			?>
			<div class="notice notice-info is-dismissible matador-welcome-admin-notice">
				<img src="<?php echo esc_url( Matador::$path . 'assets/images/matador-jobs-avatar-on-white.png' ); ?>"
				     alt="Matador Jobs plugin logo" />
				<span>
					<?php echo wp_kses_post( __( 'Welcome to Matador Jobs!', 'matador-jobs' ) . ' ' . __( 'To get started, connect your site to Bullhorn!', 'matador-jobs' ) ); ?>
				</span>
				<a class="button button-primary"
				   href="<?php echo esc_url( admin_url() . 'edit.php?post_type=' . Matador::variable( 'post_type_key_job_listing' ) . '&page=connect-to-bullhorn' ); ?>">
					<?php esc_html_e( 'Open Bullhorn Connection Assistant', 'matador-jobs' ); ?>
				</a>
			</div>
			<?php
		}

		if ( get_current_screen()->parent_file === 'edit.php?post_type=matador-job-listings' ) {

			if ( get_transient( Matador::variable( 'doing_sync', 'transients' ) ) ) {
				printf(
					'<div class="notice notice-%1$s is-dismissible"><p>%2$s</p></div>',
					esc_attr( 'info' ),
					wp_kses_post( __( 'Matador is currently syncing jobs and applications. Reload your admin page for updates.', 'matador-jobs' ) )
				);
			}

			if ( get_transient( Matador::variable( 'doing_app_sync', 'transients' ) ) ) {
				printf(
					'<div class="notice notice-%1$s is-dismissible"><p>%2$s</p></div>',
					esc_attr( 'info' ),
					wp_kses_post( __( 'Matador is currently syncing applications. Reload your application page for updates.', 'matador-jobs' ) )
				);
			}

			if ( $notices && is_array( $notices ) ) {
				foreach ( $notices as $notice ) {

					if ( $notice['type'] instanceof Severity ) {
						$notice['type'] = $notice['type']->value;
					}

					printf(
						'<div class="notice notice-%1$s is-dismissible"><p>%2$s</p></div>',
						esc_attr( $notice['type'] ),
						wp_kses_post( $notice['message'] )
					);
				}
				delete_transient( self::$transient_key );
			}
		}
	}

	/**
	 * Is Not Duplicate Notice
	 *
	 * @since 3.0.0
	 *
	 * @param array  $notices Array of Admin Notices. Default to empty array.
	 * @param string $name Name of possibly duplicate Admin Notice. Default empty string.
	 *
	 * @return bool
	 */
	private static function is_not_duplicate( $notices = array(), $name = '' ) {

		if ( empty( $name ) || empty( $notices ) ) {

			return true;
		}

		foreach ( $notices as $notice ) {
			if ( array_key_exists( 'name', $notice ) && $name === $notice['name'] ) {

				return false;
			}
		}

		return true;
	}

	/**
	 * Career Portal Domain Root Mismatch Notice
	 *
	 * @since 3.8.0
	 *
	 * @return void
	 */
	public static function career_portal_domain_root_admin_alert() {

		/**
		 * Should Check Bullhorn careerPortalDomainRoot
		 *
		 * @wordpress-filter Should Check Bullhorn careerPortalDomainRoot
		 *
		 * @see /includes/class-admin-tasks.php::check_career_portal_domain_root() for documentation
		 */
		// PHPCS:Disable WordPress.NamingConventions.ValidHookName.NotLowercase -- this hook name is based on BH field.
		if ( ! apply_filters( 'matador_health_check_bullhorn_careerPortalDomainRoot_should_check', true ) ) {

			return;
		}
		// PHPCS:Enable WordPress.NamingConventions.ValidHookName.NotLowercase

		if ( 1 === (int) Matador::setting( 'bullhorn_ignore_career_portal_root' ) ) {

			return;
		}

		if ( get_transient( Matador::variable( 'bullhorn_career_portal_remind_24', 'transients' ) ) ) {

			return;
		}

		if ( - 1 !== (int) get_transient( Matador::variable( 'bullhorn_career_portal_domain_root', 'transients' ) ) ) {

			return;
		}

		$message[] = __( 'Your Matador Jobs job board URL on this site is not set in Bullhorn as your "Career Portal" URL. If this site operates as your primary job board, this will impact the performance of other Bullhorn integrations.', 'matador-jobs' );
		// Translators: placeholder is a URL.
		$message[] = sprintf( __( 'If this site is your primary job board, your careerPortalDomainRoot should be %s.', 'matador-jobs' ), '<code>' . esc_url( trailingslashit( get_home_url() . '/' . Matador::setting( 'post_type_slug_job_listing' ) ) ) . '{?}</code>' );
		$message[] = __( 'See our help documentation site for more information.', 'matador-jobs' );
		$message[] = '<br /><br />';

		$button    = '<a class="button button-primary" href="%s">%s</a>';
		$url       = add_query_arg( 'recheck_domain_root', true );
		$message[] = sprintf( $button, $url, esc_html__( 'Retest', 'matador-jobs' ) );

		$button    = '<a class="button button-secondary" href="%s">%s</a>';
		$url       = add_query_arg( 'hide_domain_root_check', true );
		$message[] = ' ' . sprintf( $button, $url, esc_html__( 'Remind Me Tomorrow', 'matador-jobs' ) );

		$button    = '<a class="button button-secondary" target="_blank" href="%s">%s</a>';
		$url       = 'https://docs.matadorjobs.com/articles/bullhorn-careerportaldomainroot-setting/';
		$message[] = sprintf( $button, $url, esc_html__( 'Help Doc Article', 'matador-jobs' ) );

		self::add( implode( ' ', $message ), 'notice', 'bullhorn-career_portal_domain_root' );
	}

	public static function matador_400_announcement() {
		$message = [];
		$message[] = '<h1>' . __( 'Matador Jobs Pro 4.0.0 Inbound!' ) . '</h1>';
		$message[] = '<p>' . __( 'After nearly two years of development, Matador Jobs 4.0.0 is coming very, very soon. We made a page on our site to show you what is coming! Also, we are accepting volunteers to help us finish testing!', 'matador-jobs' ) . '</p>';
				
		$info_url    = 'https://matadorjobs.com/product/whats-new-in-matador-jobs-4-0-0/';
		$info_button = '<a class="button button-primary" target="_blank" href=%1$s>%2$s</a>';
		$message[]   = sprintf( $info_button, $info_url,  __( 'Learn About 4.0.0', 'matador-jobs' ) );

		$beta_url    = 'https://matadorjobs.com/product/matador-jobs-4-0-0-beta-testing/';
		$info_button = '<a class="button button-primary" target="_blank" href=%1$s>%2$s</a>';
		$message[]   = sprintf( $info_button, $beta_url,  __( 'Test 4.0.0', 'matador-jobs' ) );

		self::add( implode( ' ', $message ), 'notice', 'matador-400-announcement' );
	}
}
