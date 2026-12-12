import { __ } from '@wordpress/i18n';

import Button from '../../../../../bpl-tools/Components/Button/Button';
import '../../../../../bpl-tools/ProControls/AdvertiseCard/style.scss';

import { proPricingUrl } from '../../../utils/proShowcase';

/**
 * Sidebar card about Alert Box Block Pro, a separate plugin. Informational only: everything in
 * this plugin works without it, so the wording never suggests anything here is held back.
 */
const ProCard = () => {
	const { pricingUrl = proPricingUrl } = window.alertboxblockEditor || {};

	return <div className='bPlAdvertiseCard getPro'>
		<h4>{__('Alert Box Block Pro', 'alert-box-block')}</h4>
		<p>{__('A separate plugin that adds 5 more blocks and 11 more themes.', 'alert-box-block')}</p>

		<Button variant='primary' href={pricingUrl} target='_blank' rel='noopener noreferrer'>
			{__('See Alert Box Block Pro', 'alert-box-block')}
		</Button>
	</div>;
};
export default ProCard;
