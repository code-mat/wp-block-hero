<?php

$wrapper_attributes = get_block_wrapper_attributes(
	array(
		'id'    => $attributes['anchor'] ?? '',
		'class' => 'hero',
	)
);

$background_image = isset( $attributes['backgroundImage'] ) ? (int) $attributes['backgroundImage'] : 0;
$title            = $attributes['title'] ?? '';
$use_video        = $attributes['useVideo'] ?? false;
$video_url        = $attributes['videoUrl'] ?? '';
$show_overlay     = $attributes['showOverlay'] ?? false;
$overlay          = isset( $attributes['overlay'] ) ? (int) $attributes['overlay'] : 30;
$show_scroll_to   = $attributes['showScrollTo'] ?? false;
$scroll_to_target = $attributes['scrollToTarget'] ?? '';
$scroll_to_text   = $attributes['scrollToText'] ?? '';

?>

<div <?php echo $wrapper_attributes; ?>>
	<?php if ( $background_image ) : ?>
		<?php
			echo wp_get_attachment_image(
				$background_image,
				'full',
				false,
				array(
					'class'         => 'hero__bg',
					'alt'           => '',
					'decoding'      => 'async',
					'fetchpriority' => 'high',
					'aria-hidden'   => 'true',
				)
			);
		?>
	<?php endif; ?>

	<?php if ( $use_video && $video_url ) : ?>
		<div class="hero__video">
			<iframe
				class="hero__video-src"
				src="<?php echo esc_url( $video_url ); ?>"
				width="1000"
				height="600"
				frameborder="0"
				loading="lazy"
				allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
				allowfullscreen
				aria-hidden="true"
			>
			</iframe>
		</div>
	<?php endif; ?>

	<?php if ( $show_overlay ) : ?>
		<div class="hero__overlay" style="opacity: <?php echo esc_attr( $overlay ); ?>%"></div>
	<?php endif; ?>

	<div class="hero__container container">
		<?php if ( $title ) : ?>
			<h1 class="hero__title"><?php echo esc_html( $title ); ?></h1>
		<?php endif; ?>
		<?php if ( $show_scroll_to && ! empty( $scroll_to_target ) ) : ?>
			<a href="<?php echo esc_attr( $scroll_to_target ); ?>"
				class="hero__btn"
				aria-label="<?php echo esc_attr( sprintf( __( 'Scroll to %s', 'YOURDOMAIN' ), $scroll_to_target ) ); ?>">
				<?php echo esc_html( $scroll_to_text ); ?>
			</a>
		<?php endif; ?>
	</div>
</div>
