<?php
/**
 * Template: Matador Credits
 *
 * Override this in your theme by copying it to wp-content/themes/{yourtheme}/matador/jobs-listings-table.php.
 *
 * @link        https://matadorjobs.com/
 * @since       1.0.0
 *
 * @package     Matador Jobs
 * @subpackage  Templates
 * @author      Matador Software LLC, Jeremy Scott, Paul Bearne
 * @copyright   (c) 2017-2021, Matador Software, LLC
 *
 * @license     https://opensource.org/licenses/GPL-3.0 GNU General Public License version 3
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit; // Exit if accessed directly.
}

?>

<div class="matador-powered-by">

	<p>
		<?php esc_html_e( 'Job Board Powered by', 'matador-jobs' ); ?>
		<a href="https://matadorjobs.com/" target="_blank"><?php esc_html_e( 'Matador Jobs', 'matador-jobs' ); ?></a>
	</p>

</div>
