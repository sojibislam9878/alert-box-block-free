import { __, sprintf } from '@wordpress/i18n';

import { proBlocks, proThemes } from '../../utils/proShowcase';

import './ProAds.scss';

/**
 * Welcome-page "More in Pro" card: a short, scannable list of what Alert Box
 * Block Pro (a separate plugin) adds, with demo links, then Pro Features and
 * Pricing.
 */
const external = { target: '_blank', rel: 'noopener noreferrer' };

const ProAds = () => <div className='abbProAds bPlDashboardCard'>
	<div className='abbProAds__head'>
		<span className='abbProAds__badge'>{__('PRO', 'alert-box-block')}</span>
		<h3>{__('Get More with Alert Box Block Pro', 'alert-box-block')}</h3>
		<p>{sprintf(
			/* translators: 1: Number of Pro blocks, 2: Number of Pro themes. */
			__('%1$d more alert blocks and %2$d more one-click themes with titles, buttons and file links.', 'alert-box-block'),
			proBlocks.length,
			proThemes.length
		)}</p>
	</div>

	<ul className='abbProAds__blocks'>
		{proBlocks.map(({ key, icon, title, hook, demo }) => <li key={key}>
			<a href={demo} {...external} className='abbProAds__block'>
				<span className='abbProAds__icon'>{icon}</span>
				<span className='abbProAds__text'>
					<strong>{title}</strong>
					<span>{hook}</span>
				</span>
			</a>
		</li>)}
	</ul>

	<div className='abbProAds__themes'>
		<span className='abbProAds__label'>{__('Plus Pro themes:', 'alert-box-block')}</span>
		{proThemes.map((t) => <span key={t.key} className='abbProAds__chip'>{t.label}</span>)}
	</div>

	<div className='abbProAds__actions'>
		<a href='#/pro-features' className='abbProAds__btn is-ghost'>{__('See Previews', 'alert-box-block')}</a>
		<a href='#/pricing' className='abbProAds__btn is-primary'>{__('View Pricing Plan', 'alert-box-block')}</a>
	</div>
</div>;

export default ProAds;
