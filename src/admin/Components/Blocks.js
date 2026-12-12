import { __, sprintf } from '@wordpress/i18n';

import '../../../../bpl-tools/Admin/Blocks/style.scss';
import { demoIcon } from '../../../../bpl-tools/utils/icons';

import { alertIcon } from '../../utils/icons';
import { linksFor } from '../promo/links';
import { proBlocks } from '../../utils/proShowcase';

/**
 * Dashboard "Blocks" page — a static list, no on/off switches.
 *
 * The free plugin has one block (Alert Box). The Pro blocks are listed for
 * information only: they belong to Alert Box Block Pro, a separate plugin, and
 * none of their code is in this one. Each card links to its live demo.
 */
const BlockCard = ( { icon, title, hook, demo, badge, isPro = false } ) => <div className='block'>
	<div className='icon'>{icon}</div>

	<div className='name'>
		<p className='blockTitle'>{title}</p>
		{hook && <small className='abbBlockHook'>{hook}</small>}
	</div>

	{demo && <a className='actionBtn' href={demo} target='_blank' rel='noopener noreferrer' title={__('Live demo', 'alert-box-block')} aria-label={sprintf(
		/* translators: %s: Block name. */
		__('%s live demo', 'alert-box-block'),
		title
	)}>
		{demoIcon}
	</a>}

	<p className={`blockBadge ${isPro ? 'blockProBadge' : ''}`}>{badge}</p>
</div>;

const Blocks = () => <div className='bPlDashboardBlocks abbBlocksPage'>
	<div className='blocksTop'>
		<h2>{sprintf(
			/* translators: %d: Number of blocks. */
			__('All Blocks (%d)', 'alert-box-block'),
			1 + proBlocks.length
		)}</h2>
	</div>

	<div className='blocksContent'>
		<div className='blocksGroup'>
			<h3 className='groupTitle'>{__('Included in Alert Box Block', 'alert-box-block')}</h3>

			<div className='dashboardBlocks'>
				<BlockCard
					icon={alertIcon}
					title={__('Alert Box', 'alert-box-block')}
					hook={__('6 themes, icons, dismissible alerts and shortcodes', 'alert-box-block')}
					demo={linksFor( 'alert' ).demo}
					badge={__('Free', 'alert-box-block')}
				/>
			</div>
		</div>

		<div className='blocksGroup'>
			<h3 className='groupTitle'>{__('In Alert Box Block Pro', 'alert-box-block')}</h3>
			<p className='abbBlocksNote'>{__('These blocks come with Alert Box Block Pro, a separate plugin. Open a demo to see one in action.', 'alert-box-block')}</p>

			<div className='dashboardBlocks'>
				{proBlocks.map( ( { key, icon, title, hook, demo } ) => <BlockCard
					key={key}
					icon={icon}
					title={title}
					hook={hook}
					demo={demo}
					badge={__('Pro', 'alert-box-block')}
					isPro
				/> )}
			</div>

			<p className='abbBlocksCta'>
				<a href='#/pro-features' className='button'>{__('See Previews', 'alert-box-block')}</a>
				<a href='#/pricing' className='button button-primary'>{__('View Pricing Plan', 'alert-box-block')}</a>
			</p>
		</div>
	</div>
</div>;

export default Blocks;
