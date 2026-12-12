import { useState } from '@wordpress/element';
import { Button } from '@wordpress/components';
import { __, sprintf } from '@wordpress/i18n';

import { proThemes, proBlocks, proDemoUrl } from '../../../utils/proShowcase';
import './style.scss';

const external = { target: '_blank', rel: 'noopener noreferrer' };

/**
 * Picture grid of what Alert Box Block Pro (a separate plugin) adds, with
 * "Pro Themes" / "Pro Blocks" tabs. Pictures and links only — each card opens
 * a live demo in a new tab. Used by the editor gallery modal and the
 * dashboard "Pro Features" page.
 */
const ProShowcase = () => {
	const [ tab, setTab ] = useState( 'themes' );

	const items = 'themes' === tab
		? proThemes.map( ( t ) => ( { key: t.key, title: t.label, image: t.image, demo: proDemoUrl } ) )
		: proBlocks.map( ( b ) => ( { key: b.key, title: b.title, hook: b.hook, image: b.image, demo: b.demo } ) );

	return (
		<div className="abbProGallery">
			<div className="abbProGallery__tabs" role="tablist">
				<Button role="tab" aria-selected={ 'themes' === tab } variant={ 'themes' === tab ? 'primary' : 'secondary' } onClick={ () => setTab( 'themes' ) }>
					{ /* translators: %d: number of Pro themes */ }
					{ sprintf( __( 'Pro Themes (%d)', 'alert-box-block' ), proThemes.length ) }
				</Button>
				<Button role="tab" aria-selected={ 'blocks' === tab } variant={ 'blocks' === tab ? 'primary' : 'secondary' } onClick={ () => setTab( 'blocks' ) }>
					{ /* translators: %d: number of Pro blocks */ }
					{ sprintf( __( 'Pro Blocks (%d)', 'alert-box-block' ), proBlocks.length ) }
				</Button>
			</div>

			<ul className={ `abbProGallery__grid is-${ tab }` }>
				{ items.map( ( item ) => (
					<li key={ item.key } className="abbProGallery__card">
						<a href={ item.demo } { ...external } className="abbProGallery__link">
							<span className="abbProGallery__media">
								{ item.image && <img src={ item.image } alt="" loading="lazy" /> }
							</span>
							<span className="abbProGallery__meta">
								<strong>{ item.title }</strong>
								<span className="abbProGallery__badge">{ __( 'Pro', 'alert-box-block' ) }</span>
							</span>
							{ item.hook && <span className="abbProGallery__hook">{ item.hook }</span> }
							<span className="abbProGallery__demo">
								{ __( 'Live demo', 'alert-box-block' ) }
								<span className="screen-reader-text">{ __( '(opens in a new tab)', 'alert-box-block' ) }</span>
							</span>
						</a>
					</li>
				) ) }
			</ul>
		</div>
	);
};

export default ProShowcase;
