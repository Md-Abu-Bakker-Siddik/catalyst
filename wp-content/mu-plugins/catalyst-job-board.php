<?php
/**
 * Plugin Name: Catalyst Job Board Tweaks
 * Description: Front-end enhancements for the Matador job board (custom styled dropdowns for the search form). Copy this file to staging's wp-content/mu-plugins/ when deploying.
 * Author: Sakib Chowdhury
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Add placeholder text to the application form fields, built from each
 * field's label. Labels are visually hidden by CSS, so the placeholder is
 * what tells the visitor which field is which. Required fields get a "*".
 */
add_filter( 'matador_application_fields', function ( $fields ) {

	foreach ( $fields as $key => $field ) {

		if ( empty( $field['type'] ) || ! in_array( $field['type'], array( 'text', 'email', 'tel', 'textarea' ), true ) ) {
			continue;
		}

		// Client requirement: first name, last name and phone are mandatory.
		if ( in_array( $key, array( 'firstName', 'lastName', 'phone' ), true ) ) {
			$fields[ $key ]['attributes']['required'] = true;
			$field['attributes']['required']          = true;
		}

		$label = isset( $field['label'] ) ? rtrim( trim( wp_strip_all_tags( $field['label'] ) ), ':.' ) : '';

		if ( ! $label ) {
			continue;
		}

		if ( ! empty( $field['attributes']['required'] ) ) {
			$label .= ' *';
		}

		$fields[ $key ]['attributes']['placeholder'] = $label;
	}

	return $fields;
} );

/**
 * Replace the native <select> elements in the Matador search form with a
 * styled custom dropdown. The native select stays in the DOM (hidden) so the
 * form still submits normally and works without JavaScript.
 */
add_action( 'wp_footer', function () {

	if ( ! ( is_page( 'job-search' ) || is_singular( 'matador-job-listings' ) || is_post_type_archive( 'matador-job-listings' ) ) ) {
		return;
	}
	?>
	<script>
	(function () {
		function buildSelect(sel) {
			var wrap = document.createElement('div');
			wrap.className = 'cat-select';
			sel.parentNode.insertBefore(wrap, sel);
			wrap.appendChild(sel);

			var toggle = document.createElement('button');
			toggle.type = 'button';
			toggle.className = 'cat-select-toggle';
			toggle.textContent = sel.options.length ? sel.options[sel.selectedIndex < 0 ? 0 : sel.selectedIndex].text : '';

			var panel = document.createElement('div');
			panel.className = 'cat-select-panel';

			Array.prototype.forEach.call(sel.options, function (opt, i) {
				var item = document.createElement('div');
				item.className = 'cat-select-option' + (i === sel.selectedIndex ? ' is-selected' : '');
				item.textContent = opt.text;
				item.setAttribute('data-value', opt.value);
				item.addEventListener('click', function () {
					sel.selectedIndex = i;
					toggle.textContent = opt.text;
					var prev = panel.querySelector('.is-selected');
					if (prev) { prev.classList.remove('is-selected'); }
					item.classList.add('is-selected');
					wrap.classList.remove('open');
					sel.dispatchEvent(new Event('change', { bubbles: true }));
				});
				panel.appendChild(item);
			});

			wrap.appendChild(toggle);
			wrap.appendChild(panel);

			toggle.addEventListener('click', function () {
				var others = document.querySelectorAll('.cat-select.open');
				Array.prototype.forEach.call(others, function (w) {
					if (w !== wrap) { w.classList.remove('open'); }
				});
				wrap.classList.toggle('open');
			});

			toggle.addEventListener('keydown', function (e) {
				if (e.key === 'Escape') { wrap.classList.remove('open'); }
			});
		}

		var selects = document.querySelectorAll('.catalyst-jobs-search select');
		Array.prototype.forEach.call(selects, buildSelect);

		document.addEventListener('click', function (e) {
			if (!e.target.closest('.cat-select')) {
				var open = document.querySelectorAll('.cat-select.open');
				Array.prototype.forEach.call(open, function (w) { w.classList.remove('open'); });
			}
		});
	})();
	</script>
	<?php
} );
