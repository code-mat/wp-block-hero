/**
 * WordPress dependencies
 */
import { __ } from '@wordpress/i18n';
import {
	useBlockProps,
	InspectorControls,
	RichText,
	MediaUploadCheck,
	MediaUpload,
} from '@wordpress/block-editor';
import {
	PanelBody,
	ToggleControl,
	RangeControl,
	TextControl,
	Button,
} from '@wordpress/components';

const Edit = ( { attributes, setAttributes } ) => {
	const {
		title,
		backgroundImage,
		useVideo,
		videoUrl,
		showOverlay,
		overlay,
		showScrollTo,
		scrollToText,
		scrollToTarget,
	} = attributes;

	const blockProps = useBlockProps();

	return (
		<div { ...blockProps } className="hero">
			<InspectorControls>
				<PanelBody title={ __( 'Hero Settings', 'wp-hero-block' ) }>
					<MediaUploadCheck>
						<MediaUpload
							onSelect={ ( media ) => {
								setAttributes( { backgroundImage: media.id } );
							} }
							allowedTypes={ [ 'image' ] }
							value={ backgroundImage }
							render={ ( { open } ) => (
								<Button
									onClick={ open }
									variant="primary"
									style={ { marginBottom: '15px' } }
								>
									{ backgroundImage
										? __(
												'Change Background',
												'wp-hero-block'
										  )
										: __(
												'Add Background',
												'wp-hero-block'
										  ) }
								</Button>
							) }
						/>
					</MediaUploadCheck>
					<ToggleControl
						label={ __( 'Use video', 'wp-hero-block' ) }
						checked={ useVideo }
						onChange={ ( value ) =>
							setAttributes( { useVideo: value } )
						}
					/>
					{ useVideo && (
						<TextControl
							label={ __( 'Video URL', 'wp-hero-block' ) }
							value={ videoUrl }
							onChange={ ( value ) =>
								setAttributes( { videoUrl: value } )
							}
							placeholder="https://example.com/video.mp4"
						/>
					) }
					<ToggleControl
						label={ __( 'Show overlay', 'wp-hero-block' ) }
						checked={ showOverlay }
						onChange={ ( value ) =>
							setAttributes( { showOverlay: value } )
						}
					/>
					{ showOverlay && (
						<RangeControl
							label={ __(
								'Overlay Opacity (%)',
								'wp-hero-block'
							) }
							value={ overlay }
							onChange={ ( value ) =>
								setAttributes( { overlay: value } )
							}
							min={ 1 }
							max={ 100 }
							step={ 1 }
						/>
					) }
					<ToggleControl
						label={ __( 'Show scroll to button', 'wp-hero-block' ) }
						checked={ showScrollTo }
						onChange={ ( value ) =>
							setAttributes( { showScrollTo: value } )
						}
					/>
					{ showScrollTo && (
						<TextControl
							label={ __(
								'Scroll to target (ID of the section)',
								'wp-hero-block'
							) }
							value={ scrollToTarget }
							onChange={ ( value ) =>
								setAttributes( { scrollToTarget: value } )
							}
							placeholder={ __( '#section', 'wp-hero-block' ) }
						/>
					) }
				</PanelBody>
			</InspectorControls>
			{ backgroundImage && (
				<img
					src={ wp.media.attachment( backgroundImage ).get( 'url' ) }
					alt=""
					className="hero__bg"
					aria-hidden="true"
				/>
			) }
			{ useVideo && videoUrl && (
				<div className="hero__video">
					<iframe
						src={ videoUrl }
						title={ __( 'Video', 'wp-hero-block' ) }
						autoPlay
						className="hero__video-src"
					></iframe>
				</div>
			) }
			{ showOverlay && (
				<div
					className="hero__overlay"
					style={ { opacity: `${ overlay }%` } }
				></div>
			) }
			<div className="hero__container container">
				<RichText
					tagName="h1"
					value={ title }
					onChange={ ( value ) => {
						setAttributes( { title: value } );
					} }
					className="hero__title"
					placeholder={ __( 'Title', 'wp-hero-block' ) }
				/>
				{ showScrollTo && scrollToTarget && (
					<a href={ scrollToTarget } className="hero__btn">
						<RichText
							tagName="span"
							value={ scrollToText }
							onChange={ ( value ) => {
								setAttributes( {
									scrollToText: value,
								} );
							} }
							placeholder={ __(
								'Enter scroll to section text…',
								'wp-hero-block'
							) }
						/>
					</a>
				) }
			</div>
		</div>
	);
};

export default Edit;
