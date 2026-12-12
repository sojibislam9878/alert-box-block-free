import { __, sprintf } from '@wordpress/i18n';

import { linksFor } from './links';
import { proBlocks } from '../../utils/proShowcase';

// One card per Pro feature: a live mini preview (pure CSS in promo.scss) + a one-line hook.
const slides = [
	{
		key: 'bar',
		title: __( 'Announcement Bar', 'alert-box-block' ),
		hook: __( 'A sticky promo strip with countdown, schedule and dismiss memory.', 'alert-box-block' ),
		preview: (
			<div className="abbPromo__bar">
				<div className="abbPromo__barStrip"><em /><b>{ __( 'Shop', 'alert-box-block' ) }</b></div>
				<i /><i /><i />
			</div>
		),
	},
	{
		key: 'countdown',
		title: __( 'Countdown Alert', 'alert-box-block' ),
		hook: __( 'Fixed or evergreen sale timers that create real urgency.', 'alert-box-block' ),
		preview: (
			<div className="abbPromo__countdown">
				{ [ '02', '14', '37', '09' ].map( ( n, i ) => <i key={ i } style={ { '--i': i } }>{ n }</i> ) }
			</div>
		),
	},
	{
		key: 'popup',
		title: __( 'Popup Alert', 'alert-box-block' ),
		hook: __( 'Exit-intent, scroll, delay or click popups with coupon codes.', 'alert-box-block' ),
		preview: (
			<div className="abbPromo__popup">
				<div className="abbPromo__popupCard">
					<span>-30%</span>
					<em /><em />
					<b>SAVE30</b>
				</div>
			</div>
		),
	},
	{
		key: 'toast',
		title: __( 'Toast Notifications', 'alert-box-block' ),
		hook: __( 'Rotating social-proof toasts that pop up in any corner.', 'alert-box-block' ),
		preview: (
			<div className="abbPromo__toast">
				<i><span /><em /></i>
				<i><span /><em /></i>
			</div>
		),
	},
	{
		key: 'ticker',
		title: __( 'News Ticker', 'alert-box-block' ),
		hook: __( 'A breaking-news ticker fed by your posts or custom items.', 'alert-box-block' ),
		preview: (
			<div className="abbPromo__ticker">
				<b>{ __( 'LIVE', 'alert-box-block' ) }</b>
				<div className="abbPromo__tickerTrack"><em /><em /><em /><em /><em /><em /></div>
			</div>
		),
	},
	{
		key: 'themes',
		title: __( '11 Pro Themes', 'alert-box-block' ),
		hook: __( 'Admin, file, bookmark, tip and more — restyle any alert in one click.', 'alert-box-block' ),
		preview: (
			<div className="abbPromo__themes">
				<i className="is-a" /><i className="is-b" /><i className="is-c" />
			</div>
		),
	},
];

const external = { target: '_blank', rel: 'noopener noreferrer' };

const demoIcon = <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 3h7v7h-2V6.4l-9.3 9.3-1.4-1.4L17.6 5H14V3zM5 5h6v2H5v12h12v-6h2v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z" /></svg>;
const videoIcon = <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 1 1 0 20 10 10 0 0 1 0-20zm-2 6v8l6-4-6-4z" /></svg>;

/**
 * Informational "More in Pro" card for the shortcode editor sidebar: what
 * Alert Box Block Pro (a separate plugin) adds, with live-demo links.
 */
const ProPromo = ( { links } ) => {
	const mainHref = links.pricing || '#';

	return (
		<div className="abbPromo">
			<div className="abbPromo__glow" aria-hidden="true" />

			<div className="abbPromo__top">
				<span className="abbPromo__badge">{ __( 'PRO', 'alert-box-block' ) }</span>
				<span className="abbPromo__count">
					{ /* translators: %d: number of Pro blocks */ }
					{ sprintf( __( '%d premium blocks', 'alert-box-block' ), proBlocks.length ) }
				</span>
			</div>

			<h3 className="abbPromo__title">
				{ __( 'Make every alert', 'alert-box-block' ) }{ ' ' }
				<span>{ __( 'stand out.', 'alert-box-block' ) }</span>
			</h3>

			<ul className="abbPromo__cards">
				{ slides.map( ( slide, i ) => {
					const { demo, video } = linksFor( slide.key );
					return (
						<li key={ slide.key } className="abbPromo__card" style={ { '--n': i } }>
							<div className={ `abbPromo__preview is-${ slide.key }` } aria-hidden="true">
								{ slide.preview }
							</div>
							<div className="abbPromo__cardText">
								<strong>
									{ slide.title }
									<span className="abbPromo__tag">{ __( 'Pro', 'alert-box-block' ) }</span>
								</strong>
								<span>{ slide.hook }</span>
							</div>
							<div className={ `abbPromo__links${ video ? '' : ' is-single' }` }>
								<a className="abbPromo__link" href={ demo } { ...external }>
									{ demoIcon }
									{ __( 'Live demo', 'alert-box-block' ) }
									{ /* translators: %s: feature name */ }
									<span className="screen-reader-text">{ sprintf( __( 'of %s (opens in a new tab)', 'alert-box-block' ), slide.title ) }</span>
								</a>
								{ video && (
									<a className="abbPromo__link" href={ video } { ...external }>
										{ videoIcon }
										{ __( 'Watch video', 'alert-box-block' ) }
										{ /* translators: %s: feature name */ }
										<span className="screen-reader-text">{ sprintf( __( 'of %s (opens in a new tab)', 'alert-box-block' ), slide.title ) }</span>
									</a>
								) }
							</div>
						</li>
					);
				} ) }
			</ul>

			<a className="abbPromo__buy" href={ mainHref }>
				<span>{ __( 'Get Alert Box Block Pro', 'alert-box-block' ) }</span>
				<span className="abbPromo__buyArrow" aria-hidden="true">→</span>
			</a>
		</div>
	);
};

export default ProPromo;
