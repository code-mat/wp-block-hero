document.addEventListener( 'DOMContentLoaded', () => {
	const scrollToButton = document.querySelector( '.hero__btn' );

	if ( scrollToButton ) {
		scrollToButton.addEventListener( 'click', ( event ) => {
			event.preventDefault();

			const targetId = scrollToButton
				.getAttribute( 'href' )
				.replace( '#', '' );
			const targetElement = document.getElementById( targetId );

			if ( targetElement ) {
				targetElement.scrollIntoView( { behavior: 'smooth' } );
			} else {
				const parentSection = scrollToButton.closest( '.hero' );
				if ( parentSection ) {
					const nextSibling = parentSection.nextElementSibling;
					if ( nextSibling ) {
						nextSibling.scrollIntoView( { behavior: 'smooth' } );
					}
				}
			}
		} );
	}
} );
