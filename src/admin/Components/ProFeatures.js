import { __ } from '@wordpress/i18n';

import ProShowcase from '../../Components/Common/ProShowcase/ProShowcase';

/**
 * Dashboard "Pro Features" page: previews of the themes and blocks that come
 * with Alert Box Block Pro, a separate plugin. Pictures and links only.
 */
const ProFeatures = () => <div className='bPlDashboardCard abbProFeatures'>
	<h2>{__('Alert Box Block Pro', 'alert-box-block')}</h2>
	<p>{__('These themes and blocks come with Alert Box Block Pro, a separate plugin. Click any preview to open its live demo.', 'alert-box-block')}</p>

	<ProShowcase />

	<p className='abbProFeatures__cta'>
		<a href='#/pricing' className='button button-primary'>{__('View Pricing Plan', 'alert-box-block')}</a>
	</p>
</div>;

export default ProFeatures;
